// Add your custom JavaScript for storefront pages here.
const insertArrowOnMenuMobile = () => {
    document.querySelectorAll('#categories-nav a[data-toggle]').forEach(element => {
        const contentArrow = document.createElement('div');
        contentArrow.classList.add('arrow-menu');
        element.appendChild(contentArrow)
    })
}
insertArrowOnMenuMobile();

// Bolinhas de cor nos cards de produto (estilo Saint Germain)
const AUR_STORE_ID = (window.ecomClient && window.ecomClient.storeId) || window.storeId || 5329
const aurProductCache = {}
const aurFetchProduct = id => {
  if (!aurProductCache[id]) {
    aurProductCache[id] = fetch(`https://ioapi.ecvol.com/${AUR_STORE_ID}/v1/products/${id}.json`)
      .then(res => (res.ok ? res.json() : null))
      .catch(() => null)
  }
  return aurProductCache[id]
}

const aurRenderSwatches = card => {
  if (card.dataset.aurSwatches || card.querySelector('.aur-swatches')) return
  card.dataset.aurSwatches = '1'
  const productId = card.dataset.productId
  if (!productId) return
  aurFetchProduct(productId).then(product => {
    if (!product || !Array.isArray(product.variations)) return
    if (card.querySelector('.aur-swatches')) return
    const colors = []
    product.variations.forEach(variation => {
      const spec = variation.specifications && variation.specifications.colors
      if (!spec || !spec[0]) return
      const { text, value } = spec[0]
      if (colors.some(c => c.text === text)) return
      const picture = (product.pictures || []).find(p => p._id === variation.picture_id)
      colors.push({ text, value, variationId: variation._id, picture })
    })
    if (colors.length < 2) return
    const link = card.querySelector('.product-card__link')
    const img = card.querySelector('.product-card__pictures img')
    const source = card.querySelector('.product-card__pictures source')
    const baseHref = link ? link.getAttribute('href').split('?')[0] : null
    const wrap = document.createElement('div')
    wrap.className = 'aur-swatches'
    colors.forEach(color => {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'aur-swatches__item'
      btn.title = color.text
      btn.setAttribute('aria-label', color.text)
      btn.style.background = color.value
      btn.addEventListener('click', ev => {
        ev.preventDefault()
        ev.stopPropagation()
        wrap.querySelectorAll('.aur-swatches__item').forEach(b => b.classList.remove('is-active'))
        btn.classList.add('is-active')
        const pic = color.picture && (color.picture.normal || color.picture.big)
        if (pic && img) {
          img.src = pic.url
          if (source) source.srcset = pic.url
        }
        if (link && baseHref) link.setAttribute('href', `${baseHref}?variation_id=${color.variationId}`)
      })
      wrap.appendChild(btn)
    })
    const name = card.querySelector('.product-card__name')
    const target = name ? name.closest('span') || name : null
    if (target && target.parentNode) {
      target.parentNode.insertBefore(wrap, target)
    } else {
      card.appendChild(wrap)
    }
  })
}

const aurScanCards = () => {
  document.querySelectorAll('.product-card[data-product-id]').forEach(aurRenderSwatches)
}
aurScanCards()
new MutationObserver(() => {
  clearTimeout(window.__aurSwatchTimer)
  window.__aurSwatchTimer = setTimeout(aurScanCards, 150)
}).observe(document.body, { childList: true, subtree: true })


// ----- acessibilidade: nomes que o tema não coloca -----
;(function aurA11y () {
  var fix = function () {
    document.querySelectorAll('.quantity-selector__item').forEach(function (box) {
      var btns = box.querySelectorAll('button')
      if (btns[0] && !btns[0].getAttribute('aria-label')) btns[0].setAttribute('aria-label', 'Diminuir quantidade')
      if (btns[1] && !btns[1].getAttribute('aria-label')) btns[1].setAttribute('aria-label', 'Aumentar quantidade')
      var input = box.querySelector('input')
      if (input && !input.getAttribute('aria-label')) input.setAttribute('aria-label', 'Quantidade')
    })
    document.querySelectorAll('iframe[name^="E-Com Plus Passport"]:not([title])').forEach(function (fr) {
      fr.setAttribute('title', 'Login da loja')
    })
  }
  var timer
  var schedule = function () { clearTimeout(timer); timer = setTimeout(fix, 200) }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule)
  else schedule()
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true })
})()
