import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightObsidian from 'starlight-obsidian';

function prefixBaseLinksIntegration() {
  return {
    name: 'prefix-base-links',
    hooks: {
      'astro:config:setup': ({ config }) => {
        const base = (config.base || '/').replace(/\/$/, '');
        if (!base) return;
        const processor = config.markdown?.processor;
        if (processor?.name === 'satteri' && Array.isArray(processor.options?.hastPlugins)) {
          processor.options.hastPlugins.push(() => ({
            name: 'prefix-base-links',
            element: {
              filter: ['a'],
              visit(node, ctx) {
                const href = node.properties?.href;
                if (
                  typeof href === 'string' &&
                  href.startsWith('/') &&
                  !href.startsWith('//') &&
                  href !== base &&
                  !href.startsWith(`${base}/`)
                ) {
                  ctx.setProperty(node, 'href', `${base}${href}`);
                }
              },
            },
          }));
        }
      },
    },
  };
}

export default defineConfig({
  site: 'https://navistarp.github.io',
  base: '/Starlight',
  integrations: [
    starlight({
      title: 'Apuntes II',
      description: 'Apuntes del Grado en Ingeniería Informática (UNED) — NaviStarp',
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'Español',
          lang: 'es',
        },
      },
      social: [
        {
          icon: 'github',
          label: 'Repositorio II_2',
          href: 'https://github.com/NaviStarp/II_2',
        },
      ],
      head: [
        {
          tag: 'link',
          attrs: {
            rel: 'preconnect',
            href: 'https://fonts.googleapis.com',
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'preconnect',
            href: 'https://fonts.gstatic.com',
            crossorigin: true,
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            content: '#0a0a0a',
          },
        },
      ],
      customCss: ['./src/styles/blueprint-emerald.css'],
      plugins: [
        starlightObsidian({
          vault: './vault',
          output: 'apuntes',
          skipGeneration: Boolean(process.env.GITHUB_ACTIONS),
          copyFrontmatter: 'starlight',
          ignore: ['**/*.pdf'],
          sidebar: {
            collapsedFolders: true,
          },
          tableOfContentsOverview: 'title',
        }),
      ],
      sidebar: [
        {
          label: 'Inicio',
          items: [
            { label: 'Portada', link: '/' },
            { label: 'Dashboard 1.er Cuatrimestre', link: '/apuntes/01_semestre/00_dashboard/' },
            { label: 'Bloc de Notas Rápidas', link: '/apuntes/bloc_notas_rapidas/' },
          ],
        },
        {
          label: 'Redes de Computadores (RC)',
          collapsed: true,
          items: [
            {
              autogenerate: {
                directory: 'apuntes/01_Semestre/01_RC_Redes_de_Computadores',
                collapsed: true,
              },
            },
          ],
        },
        {
          label: 'Prog. y Estructuras Avanzadas (PREDA)',
          collapsed: true,
          items: [
            {
              autogenerate: {
                directory: 'apuntes/01_Semestre/02_PREDA_Programacion_ED_Avanzadas',
                collapsed: true,
              },
            },
          ],
        },
        {
          label: 'Diseño y Admón. de SO (DASO)',
          collapsed: true,
          items: [
            {
              autogenerate: {
                directory: 'apuntes/01_Semestre/03_DASO_Diseno_Admin_SO',
                collapsed: true,
              },
            },
          ],
        },
        {
          label: 'Gestión de Empresas (GEI)',
          collapsed: true,
          items: [
            {
              autogenerate: {
                directory: 'apuntes/01_Semestre/04_GEI_Gestion_Empresas',
                collapsed: true,
              },
            },
          ],
        },
        {
          label: 'Fundamentos Físicos (FFI)',
          collapsed: true,
          items: [
            {
              autogenerate: {
                directory: 'apuntes/01_Semestre/05_FFI_Fundamentos_Fisicos',
                collapsed: true,
              },
            },
          ],
        },
        {
          label: 'Ingeniería de Computadores II (IC2)',
          collapsed: true,
          items: [
            {
              autogenerate: {
                directory: 'apuntes/01_Semestre/06_IC2_Ingenieria_Computadores_2',
                collapsed: true,
              },
            },
          ],
        },
        {
          label: 'Fundamentos Matemáticos (FMI)',
          collapsed: true,
          items: [
            {
              autogenerate: {
                directory: 'apuntes/01_Semestre/07_FMI_Fundamentos_Matematicos',
                collapsed: true,
              },
            },
          ],
        },
      ],
    }),
    prefixBaseLinksIntegration(),
  ],
});
