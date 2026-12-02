import getSections from "@ecomplus/storefront-template/template/js/netlify-cms/base-config/sections"
import getSettings from "@ecomplus/storefront-template/template/js/netlify-cms/base-config/collections/settings"
import getLayout from "@ecomplus/storefront-template/template/js/netlify-cms/base-config/collections/layout"
import getPages from "@ecomplus/storefront-template/template/js/netlify-cms/base-config/collections/pages"
import getBlogPosts from "@ecomplus/storefront-template/template/js/netlify-cms/base-config/collections/blog-posts"
import getExtraPages from "@ecomplus/storefront-template/template/js/netlify-cms/base-config/collections/extra-pages"
import getWidgets from "@ecomplus/storefront-template/template/js/netlify-cms/base-config/collections/widgets"

export default options => {
  options.sections = getSections(options).concat([
    {
        label: "Banners tela cheia",
        name: "hero-stack",
        widget: "object",
        icon: "https://api.iconify.design/bi:aspect-ratio.svg",
        fields: [
            {
                label: "Empilhar ao rolar",
                name: "sticky",
                widget: "boolean",
                default: true,
                hint: "Cada banner fica fixo e o próximo sobe por cima"
            },
            {
                label: "Banners",
                name: "banners",
                widget: "list",
                fields: [
                    {
                        label: "Imagem desktop",
                        name: "img",
                        widget: "image",
                        hint: "Horizontal, 1920x1080 px, sem texto na imagem"
                    },
                    {
                        label: "Imagem mobile",
                        name: "mobile_img",
                        widget: "image",
                        required: false,
                        hint: "Vertical, 1080x1920 px"
                    },
                    {
                        label: "Texto pequeno",
                        name: "title",
                        widget: "string",
                        required: false
                    },
                    {
                        label: "Título grande",
                        name: "heading",
                        widget: "string",
                        required: false
                    },
                    {
                        label: "Texto do botão",
                        name: "button_text",
                        widget: "string",
                        required: false,
                        default: "Descobrir"
                    },
                    {
                        label: "Link",
                        name: "link",
                        widget: "string",
                        required: false
                    },
                    {
                        label: "Descrição da imagem (alt)",
                        name: "alt",
                        widget: "string",
                        required: false
                    }
                ]
            }
        ]
    },
    {
        label: "Banners verticais lado a lado",
        name: "banners-split",
        widget: "object",
        icon: "https://api.iconify.design/bi:layout-split.svg",
        fields: [
            {
                label: "Banners",
                name: "banners",
                widget: "list",
                hint: "Use 2 banners",
                fields: [
                    {
                        label: "Imagem",
                        name: "img",
                        widget: "image",
                        hint: "Vertical 2:3, 1200x1800 px, sem texto na imagem"
                    },
                    {
                        label: "Título",
                        name: "title",
                        widget: "string",
                        required: false
                    },
                    {
                        label: "Texto do botão",
                        name: "button_text",
                        widget: "string",
                        required: false,
                        default: "Ver tudo"
                    },
                    {
                        label: "Link",
                        name: "link",
                        widget: "string",
                        required: false
                    },
                    {
                        label: "Descrição da imagem (alt)",
                        name: "alt",
                        widget: "string",
                        required: false
                    }
                ]
            }
        ]
    },
    {
        label: "Vídeos de produtos (stories)",
        name: "video-shelf",
        widget: "object",
        icon: "https://api.iconify.design/bi:camera-video.svg",
        fields: [
            { label: "Título", name: "title", widget: "string", required: false, default: "Veja em movimento" },
            {
                label: "Vídeos",
                name: "videos",
                widget: "list",
                fields: [
                    { label: "Vídeo (.mp4)", name: "video", widget: "file", hint: "Vertical 9:16, curto (até ~15 s) e leve (até ~3 MB). Pode subir o arquivo ou colar o link direto do .mp4" },
                    { label: "Capa (opcional)", name: "poster", widget: "image", required: false, hint: "Imagem mostrada antes do vídeo carregar" },
                    { label: "Nome do produto", name: "title", widget: "string", required: false },
                    { label: "Preço", name: "price", widget: "string", required: false, hint: "Ex.: R$ 1.890,00" },
                    { label: "Link do produto", name: "link", widget: "string", required: false, hint: "Ex.: /blazer-alfaiataria-la-fria" },
                    { label: "Texto do botão", name: "button_text", widget: "string", required: false, default: "Comprar" }
                ]
            }
        ]
    },
    {
        label: "Grid de Avaliações",
        name: "review-carousel",
        widget: "object",
        icon: "https://api.iconify.design/bi:grid.svg",
        fields: [
            {
                label: "Avaliações",
                name: "reviews",
                widget: "list",
                fields: [
                    {
                        label: "Imagem",
                        name: "img",
                        widget: "image",
                        required: false
                    },
                    {
                        label: "Nome",
                        required: false,
                        name: "nome",
                        widget: "string"
                    },
                    {
                        label: "Cidade",
                        required: false,
                        name: "cidade",
                        widget: "string"
                    },
                    {
                        label: "Texto de avaliação",
                        required: false,
                        name: "texto",
                        widget: "string"
                    }
                ]
            },
            {
                label: "Avaliações autoplay",
                name: "autoplay",
                hint: 'Troca automática de avaliações, defina 0 para desabilitar autoplay',
                min: 0,
                step: 1000,
                default: 9000,
                widget: 'number'
            },
            {
                name: "title",
                label: "Título da estante de depoimentos",
                widget: 'string'
            }
        ]
    }
  ])

  return {
    backend: {
      name: "git-gateway",
      branch: "master",
      commit_messages: {
        create: "Create {{collection}} “{{slug}}”",
        update: "Update {{collection}} “{{slug}}”",
        delete: "Delete {{collection}} “{{slug}}”",
        uploadMedia: "Upload “{{path}}”",
        deleteMedia: "[skip ci] Delete “{{path}}”",
        openAuthoring: "{{message}}"
      }
    },
    logo_url: "https://ecom.nyc3.digitaloceanspaces.com/storefront/cms.png",
    locale: "pt",
    load_config_file: Boolean(window.CMS_LOAD_CONFIG_FILE),
    media_folder: `${options.baseDir}template/public/img/uploads`,
    public_folder: "/img/uploads",
    slug: {
      encoding: "ascii",
      clean_accents: true,
      sanitize_replacement: "-"
    },
    collections: [
      getSettings(options),
      getLayout(options),
      getPages(options),
      getBlogPosts(options),
      getExtraPages(options),
      getWidgets(options)
    ]
  }
}
