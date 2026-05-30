if (document.getElementById('graficoPizza')) {

    const produtos = data.produtos;

    const grupos = {};
    produtos.forEach(p => {
        if (!grupos[p.categoria]) grupos[p.categoria] = [];
        grupos[p.categoria].push(p);
    });

    const categorias = Object.keys(grupos);
    const quantidades = categorias.map(c => grupos[c].length);
    const medias = categorias.map(c => {
        const soma = grupos[c].reduce((acc, p) => acc + p.preco, 0);
        return Math.round(soma / grupos[c].length);
    });

    const cores = ['#7c6af7', '#f76aab', '#6af7c8', '#f7c46a'];

    new Chart(document.getElementById('graficoPizza'), {
        type: 'pie',
        data: {
            labels: categorias,
            datasets: [{ data: quantidades, backgroundColor: cores }]
        }
    });

    new Chart(document.getElementById('graficoBarras'), {
        type: 'bar',
        data: {
            labels: categorias,
            datasets: [{ label: 'Preço Médio (R$)', data: medias, backgroundColor: cores }]
        },
        options: { scales: { y: { beginAtZero: true } } }
    });

}



