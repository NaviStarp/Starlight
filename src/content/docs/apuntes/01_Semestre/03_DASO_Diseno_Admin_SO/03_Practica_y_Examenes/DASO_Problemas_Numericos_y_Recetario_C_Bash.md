---
title: Problemas Numéricos Resueltos, Recetario C/Bash y Guiones de Desarrollo (DASO)
editUrl: false
head:
  - tag: link
    attrs:
      rel: stylesheet
      href: https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css
tags:
  - uned
  - informatica
  - daso
  - unix
  - problemas
  - examen
---

# 📝 Problemas Numéricos, Recetario C/Bash y Guiones de Desarrollo (DASO)

> 🗺️ [MOC](/apuntes/01_semestre/03_daso_diseno_admin_so/00_moc_daso) · ⚡ [Guía Rápida](/apuntes/01_semestre/03_daso_diseno_admin_so/02_repaso_y_chuletas/daso_guia_rapida_examen) · *(Examen 100% de desarrollo, 120 min, solo calculadora no programable).*

***

## Parte A · Problemas Numéricos Resueltos (los 4 bloques clave)

### A.1 Permisos, `umask` y Descriptores (Temas 1–2)

1. **Cálculo `(~umask) & modo`:**
   * Si `umask = 027` (`000 010 111`₂) y un programa solicita `0666` (`110 110 110`₂):
     * `~umask` = `111 101 000`₂ = `0750`.
     * `0750 & 0666` = `110 100 000`₂ = **`0640`** (`-rw-r-----`).
   * Para un directorio creado con `0777` y `umask = 022`: `0755` (`drwxr-xr-x`).
   * **Letras especiales:** `04755` → `-rwsr-xr-x` (`s` porque `x` está activo); `04644` → `-rwSr--r--` (`S` mayúscula porque falta `x`); `01777` → `drwxrwxrwt` (*sticky bit* en `/tmp`).
2. **Casos trampa en directorios:**
   * `drw-------`: `ls dir` **funciona** (`r`), pero `cd dir`, `ls -l dir` y `cat dir/f` **fallan** (falta `x` para atravesar).
   * `d-wx------`: `cd dir` y crear/abrir `dir/nombre_conocido` **funcionan**, pero `ls dir` **falla** (falta `r`).
   * `d--x------`: `cd dir` y `cat dir/fichero_legible` **funcionan** si conoces el nombre exacto; `ls dir` y crear/borrar **fallan**.
3. **Traza de puntero L/E:**
   * **`fork()` o `dup()`:** padre e hijo (o `fd1` y `fd2`) apuntan a la **misma entrada** en la tabla global de ficheros abiertos $\implies$ **comparten desplazamiento**. Si padre lee 10 bytes y luego hijo lee 5, el hijo lee bytes `10..14`.
   * **Dos `open()` independientes:** dos entradas distintas en tabla global $\implies$ desplazamientos independientes (`0..9` y `0..4`).

### A.2 Planificación `p_usrpri` y SVR4 (Tema 5)

* **SVR3 ($\text{decay}=1/2$):** `PUSER = 50`, `p_nice = 20`, `p_cpu` antes de `schedcpu` = `(40, 30, 30)`:
  * Tras `schedcpu`: `p_cpu` = `(20, 15, 15)`.
  * `p_usrpri` = $50 + \lfloor p\_cpu/4 \rfloor + 2\cdot p\_nice$:
    * A: $50 + 5 + 40 = \mathbf{95}$ | B: $50 + \lfloor 15/4 \rfloor + 40 = \mathbf{93}$ | C: $\mathbf{93}$.
  * Colas `qs` (4 prioridades/cola): `93` y `95` caen en la **cola 23 (`[92–95]`)**; el siguiente en ejecutarse es **B** (mayor prioridad que A).
* **BSD4.3 ($\text{decay} = \frac{2L}{2L+1}$):** con carga alta $L = 4 \implies \text{decay} = \frac{8}{9} \approx 0{,}889$ (cercano a `1`: penaliza más a procesos intensivos en CPU).
* **SVR4 (`ts_dptbl`):** si un proceso **agota su cuanto** $\implies$ baja prioridad a `ts_tqexp` (nuevo cuanto mayor); si **vuelve de dormir (E/S)** $\implies$ sube prioridad a `ts_slpret` (cuanto menor, mejor respuesta interactiva).

### A.3 Memoria Virtual SVR3 y Contadores COW (Tema 7)

1. **Traducción `DIRV → DIRF`:** $C_{Mp} = 2\ \text{MB}$, $S_P = 1\ \text{KB}$:
   * $NTM = \frac{2\times 2^{20}}{2^{10}} = 2048$ marcos $\implies m = \log_2 2048 = \mathbf{11\text{ bits}}$, $d = \log_2 1024 = \mathbf{10\text{ bits}}$.
   * Región de pila empieza en `DIRV_0 = 65536`; acceso a `DIRV = 68432`; la fila 2 de su tabla de páginas apunta al marco `986`:
     * $\text{DESV} = 68432 - 65536 = \mathbf{2896}$.
     * Índice $i = \lfloor 2896 / 1024 \rfloor = \mathbf{2}$ | $\text{DESF} = 2896 \bmod 1024 = \mathbf{848}$.
     * $\text{DIRF} = 986 \cdot 1024 + 848 = \mathbf{1\,010\,512}$.
2. **Evolución de los 3 contadores en `fork()` COW (región privada de datos):**

   | Paso                                               |              `region.refcount`              |     `dmp.refcount` (marco)     |           `swap.refcount`           |           Bit COW          |
   | :------------------------------------------------- | :-----------------------------------------: | :----------------------------: | :---------------------------------: | :------------------------: |
   | Inicial (padre solo, con copia en swap)            |              `1` (región padre)             |               `1`              |                 `1`                 |             `0`            |
   | Tras `fork()` (padre + hijo)                       | `1` padre / `1` hijo *(regiones distintas)* | **`2`** *(2 tablas → 1 marco)* |               **`2`**               |      **`1`** en ambos      |
   | Hijo escribe en la página (fallo protección)       |                  `1` / `1`                  |  Viejo **`1`**, Nuevo **`1`**  |       Viejo **`1`**, Nuevo `0`      | `0` en hijo (`1` en padre) |
   | Padre escribe luego (fallo protección, `dmp == 1`) |                  `1` / `1`                  |      Reutiliza marco (`1`)     | Decrementa a **`0`** (disocia swap) |        `0` en padre        |

   *(Nota: en una **región compartida** de código, `region.refcount` sube `1 → 2`, pero `dmp.refcount` sigue en **`1`** porque comparten la misma tabla de páginas).*

### A.4 Sistemas de Archivos `s5fs` y `FFS` (Tema 8)

Con punteros de bloque $n = 4\ \text{B}$ (`10` directas + `1` simple + `1` doble + `1` triple):

| Tamaño bloque $S_B$ | $N_D = S_B/4$ | Directas | Indirecta simple |   Indirecta doble  |      Indirecta triple      |
| :-----------------: | :-----------: | :------: | :--------------: | :----------------: | :------------------------: |
| **`1 KB` (1024 B)** |    **256**    |  `0..9`  |     `10..265`    |    `266..65 801`   |    `65 802..16 843 017`    |
| **`4 KB` (4096 B)** |    **1024**   |  `0..9`  |    `10..1 033`   | `1 034..1 049 609` | `1 049 610..1 074 791 433` |

* **Ejemplo ($S_B = 1\ \text{KB}$, offset $D_L = 300\,000$):**
  $B_L = \lfloor 300\,000 / 1024 \rfloor = \mathbf{292}, \qquad D_D = 300\,000 \bmod 1024 = \mathbf{992}$
  Como $292 \in [266, 65\,801]$ → **indirección doble** (**3 accesos a disco** solo para leer la dirección del bloque de datos: nodo-i ya en RAM + bloque ind. doble + bloque ind. simple, + el acceso al dato).
* **Fragmentación `s5fs` vs. `FFS`:** un fichero de `1500 B` en `s5fs` ($S_B = 4\ \text{KB}$) ocupa `4096 B` (desperdicio `2596 B`); en `FFS` (bloques 4 KB, fragmentos 512 B) ocupa **3 fragmentos = `1536 B`** (desperdicio solo `36 B`).

***

## Parte B · Recetario Mínimo Compilable de Bash y C

### B.1 Scripts Bash (Tema 2 / PED1)

```bash
#!/usr/bin/env bash
# 1. Validación de argumentos + fichero legible
if [ $# -ne 1 ] || [ ! -r "$1" ]; then
    echo "Uso: $0 <fichero_legible>" >&2
    exit 1
fi
echo "Líneas: $(wc -l < "$1")"
```

```bash
#!/usr/bin/env bash
# 2. case + for + aritmética + redirección de errores
suma=0
for f in "$@"; do
    case "$f" in
        *.txt) n=$(wc -l < "$f" 2>/dev/null || echo 0); suma=$((suma + n)) ;;
        *)     echo "Ignorado: $f" >&2 ;;
    esac
done
echo "Total líneas .txt: $suma"
```

```bash
#!/usr/bin/env bash
# 3. División con decimales usando bc + tarea en segundo plano con $!
res=$(echo "scale=2; 7 / 3" | bc)
echo "7/3 = $res"
sleep 10 &
PID=$!
echo "Proceso en segundo plano: $PID"
kill "$PID" 2>/dev/null
```

### B.2 Plantillas C con llamadas al sistema (Temas 1, 3, 4 y 6 / PEDs)

```c
/* 1. Copia con open/read/write/lseek */
int fd_in = open(argv[1], O_RDONLY);
int fd_out = open(argv[2], O_WRONLY | O_CREAT | O_TRUNC, 0644);
char buf[4096]; ssize_t n;
while ((n = read(fd_in, buf, sizeof(buf))) > 0) write(fd_out, buf, n);
close(fd_in); close(fd_out);
```

```c
/* 2. fork + execvp + wait con WEXITSTATUS */
pid_t pid = fork();
if (pid == 0) {
    char *args[] = {"ls", "-l", NULL};
    execvp("ls", args);
    perror("execvp"); _exit(127);
} else if (pid > 0) {
    int st; wait(&st);
    if (WIFEXITED(st)) printf("Salió con %d\n", WEXITSTATUS(st));
}
```

```c
/* 3. Señal fiable con sigaction + alarm + pause */
void handler(int s) { (void)s; }
struct sigaction sa = {0}; sa.sa_handler = handler;
sigemptyset(&sa.sa_mask);
sigaction(SIGALRM, &sa, NULL);
alarm(3);
pause();
```

```c
/* 4. Tubería padre-hijo emulando cmd1 | cmd2 */
int fd[2]; pipe(fd);
if (fork() == 0) {                     // hijo: escribe en pipe
    dup2(fd[1], STDOUT_FILENO);
    close(fd[0]); close(fd[1]);
    execlp("ls", "ls", NULL); _exit(127);
}
dup2(fd[0], STDIN_FILENO);             // padre: lee de pipe
close(fd[0]); close(fd[1]);
execlp("wc", "wc", "-l", NULL);
```

```c
/* 5. Esqueleto IPC System V (memoria compartida + limpieza IPC_RMID) */
key_t k = ftok("/tmp", 'A');
int shmid = shmget(k, 1024, IPC_CREAT | 0666);
char *p = shmat(shmid, NULL, 0);
if (p == (void *)-1) { perror("shmat"); return 1; }
strcpy(p, "hola");
shmdt(p);
shmctl(shmid, IPC_RMID, NULL);         // verifica luego con ipcs / ipcrm
```

***

## Parte C · Guiones Rápidos de Desarrollo (15 min/pregunta)

* **`inthand()`:** salvar registros → elevar `npi` → identificar vector → ejecutar rutina (sin dormir salvo Solaris 2.x) → restaurar `npi` → comprobar `runrun` y `issig()` al volver a modo usuario → restaurar registros y volver.
* **`syscall()`:** `trap` → cambio a modo núcleo → salvar contexto → indexar tabla de llamadas → copiar args → ejecutar rutina (error: bit acarreo `PS` + código en `R0` → `errno`/`-1`) → `issig()` → retorno a usuario.
* **`fork()`:** asignar entrada tabla procesos → copiar PID/UID/GID/área U/tabla descriptores (refs++) → regiones compartidas (`refcount++`) y privadas (`dupreg` + COW en SVR3) → ligar con `attachreg()` → capa 0 y capa 1 (`InstrC`) → devolver `PID_hijo` / `0`.
* **`exit()` + `wait()`:** deshabilitar señales → cerrar ficheros/nodos-i → liberar regiones → pasar **todos** los hijos (vivos y zombis) a `init` (`SIGCHLD` si había zombis) → `SZOMB` + `SIGCHLD` al padre → `swtch()`. Padre en `wait()` recoge código/tiempos CPU y libera la entrada.
* **`exec()`:** localizar nodo-i → validar permiso ejec. + cabecera (`S_ISUID`/`S_ISGID`) → salvar args/entorno en núcleo → `detachreg()` → `allocreg`/`attachreg`/`loadreg`/`growreg` → copiar args a nueva pila → restaurar capturadas a `SIG_DFL` (mantener ignoradas/bloqueadas) → cerrar `FCLOSEXEC` → fijar `PC` en capa 0.
* **`lookuppn()` + `specfs` + `STREAMS`:** resolución componente a componente cruzando `v_vfsmountedhere` y `VROOT`/`vfs_vnodecovered`; en `/dev`, `snode` envuelve `vnode` y apunta al **nodo-s común** único por dispositivo físico; en `STREAMS`, cabeza + módulos + driver con colas lectura/escritura comunicándose **solo por mensajes**.
