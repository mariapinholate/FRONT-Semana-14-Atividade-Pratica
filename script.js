const data = {
  produtos: [
    {
      id: 1,
      nome: "iphone 17",
      preco: 7000,
      categoria: "Celulares",
      imagem: "https://placehold.co/300x300?text=iPhone+17",
      descricao: "Lançamento mais esperado de todos",
      emEstoque: true

    },
    {
      id: 2,
      nome: "Samsung Galaxy S22",
      preco: 4000,
      categoria: "Celulares",
      imagem: "https://placehold.co/300x300?text=Samsung+Galaxy+S22",
      descricao: "Otimo desempenho e uma otima bateria",
      emEstoque: true

    },

    {
      id: 3,
      nome: "MacBook Air",
      preco: 10000,
      categoria: "Notebooks",
      imagem: "https://placehold.co/300x300?text=MacBook+Air",
      descricao: "Leve e potente",
      emEstoque: true

    },
    {
      id: 4,
      nome: "Notebook Dell",
      preco: 5000,
      categoria: "Notebooks",
      imagem: "https://placehold.co/300x300?text=Notebook+Dell",
      descricao: "Notebook para trabalhos e estudos",
      emEstoque: true

    },
    {
      id: 5,
      nome: "Fone Bluetooth",
      preco: 200,
      categoria: "Acessorios",
      imagem: "https://placehold.co/300x300?text=Fone+Bluetooth",
      descricao: "Som de alta qualidade",
      emEstoque: true


    },
    {
      id: 6,
      nome: "Mouse Gamer",
      preco: 150,
      categoria: "Acessorios",
      imagem: "https://placehold.co/300x300?text=Mouse+Gamer",
      descricao: "Alta precisão para jogos",
      emEstoque: true

    },
    {
      id: 7,
      nome: "PlayStation 5",
      preco: 4500,
      categoria: "Games",
      imagem: "https://placehold.co/300x300?text=PlayStation+5",
      descricao: "Console de nova geração",
      emEstoque: false

    },
    {

      id: 8,
      nome: "Xbox 360",
      preco: 2500,
      categoria: "Games",
      imagem: "https://placehold.co/300x300?text=Xbox+360",
      descricao: "Console compacto e rapido",
      emEstoque: true

    }
  ]
}


const productList = document.getElementById("product-list")
const productDetails = document.getElementById("product-details")

const search = document.querySelector("#search")
const category = document.querySelector("#category")
const btnRender = document.getElementById("btnRender")


function formatPrice(preco) {
  return "R$ " + preco.toFixed(2)
}



function createProductCard(produto) {
  const card = document.createElement("div")

  card.classList.add("card")
  card.setAttribute("data-id", produto.id)

  
  card.style.border = "1px solid #ccc"
  card.style.padding = "10px"
  card.style.margin = "10px"


  card.innerHTML = `
    <h3>${produto.nome}</h3>
    <img src="${produto.imagem}" style="width:100%; height:150px; object-fit:cover;">
    <p>${formatPrice(produto.preco)}</p>
    <p>${produto.categoria}</p>
    <button class="btn-details">Ver detalhes</button>
    <button class="btn-highlight">Destacar</button>
  `

 
  card.querySelector(".btn-details").addEventListener("click", () => {
    showProductDetails(produto)

  })

 
  card.querySelector(".btn-highlight").addEventListener("click", () => {
  console.log("destacou")
  card.classList.toggle("highlight")
})


  return card

}


function renderProducts(listaProdutos) {
  productList.innerHTML = ""


  listaProdutos.forEach(produto => {
    const card = createProductCard(produto)
    productList.appendChild(card)
  })

  
  const cards = document.querySelectorAll(".card")
  cards.forEach(card => {
    console.log(card.getAttribute("data-id"))
  })


}


function showProductDetails(produto) {
console.log(produto)

  productDetails.innerHTML = `
  <img src="${produto.imagem}" style="width:10%">
    <h2>${produto.nome}</h2>
    <p>${formatPrice(produto.preco)}</p>
    <p>${produto.categoria}</p>
    <p>${produto.descricao}</p>
    <p>${produto.emEstoque ? "Em estoque" : "Sem estoque"}</p>
  `

}


function filterProducts() {
  const texto = search.value.toLowerCase()
  const cat = category.value

  return data.produtos.filter(produto => {
    const matchNome = produto.nome.toLowerCase().includes(texto)
    const matchCategoria = cat === "Todas" || produto.categoria === cat

    return matchNome && matchCategoria

  })

}



function renderCategories() {
  const categorias = [...new Set(data.produtos.map(p => p.categoria))]

  category.innerHTML = '<option value="Todas">Todas</option>'

  categorias.forEach(cat => {
    const option = document.createElement("option")
    option.value = cat
    option.textContent = cat
    category.appendChild(option)

  })

}

renderCategories()
renderProducts(data.produtos)


search.addEventListener("input", () => {
  renderProducts(filterProducts())

})


category.addEventListener("change", () => {
  renderProducts(filterProducts())

})



btnRender.addEventListener("click", () => {
    search.value = ""
    category.value = "Todas"
  renderProducts(data.produtos)


})