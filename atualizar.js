const fs = require('fs');

// Simulação de busca de dados (você pode integrar com a API do Render aqui)
async function obterNovasTendencias() {
  return [
    { produto: "Fone Bluetooth 5.3", preco: "89,90", crescimento: "+210%", categoria: "Eletrônicos" },
    { produto: "Mini Impressora Térmica", preco: "129,90", crescimento: "+185%", categoria: "Eletrônicos" },
    { produto: "Ring Light de Mesa", preco: "45,90", crescimento: "+140%", categoria: "Eletrônicos" }
  ];
}

async function atualizarRadar() {
  const produtos = await obterNovasTendencias();
  
  // Monta o HTML atualizado mantendo a estrutura original
  const novoHtml = `<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>ShopeeTrends Radar - Painel de Tendências</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 p-6">
    <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-bold mb-4">⚡ ShopeeTrends Radar</h1>
        <div class="bg-white p-4 rounded shadow mb-6">
            <span class="text-green-500 font-semibold">● Status da API: Conectado (Render)</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div class="bg-white p-4 rounded shadow text-center">
                <div class="text-2xl font-bold text-orange-500">${produtos.length} em Alta</div>
                <div class="text-gray-500 text-sm">Produtos Monitorados</div>
            </div>
            <!-- Outros cards omitidos para brevidade -->
        </div>
        <h2 class="text-xl font-semibold mb-4">Top Produtos por Crescimento de Demanda</h2>
        <div class="grid grid-cols-1 gap-4">
            ${produtos.map(p => \`
                <div class="bg-white p-4 rounded shadow flex justify-between items-center">
                    <div>
                        <div class="font-bold">${p.produto}</div>
                        <div class="text-sm text-gray-500">Categoria: \${p.categoria}</div>
                    </div>
                    <div class="text-right">
                        <div class="text-orange-500 font-bold">R$ \${p.preco}</div>
                        <div class="text-green-500 text-sm">Crescimento: \${p.crescimento}</div>
                    </div>
                </div>
            \`).join('')}
        </div>
    </div>
</body>
</html>`;

  fs.writeFileSync('index.html', novoHtml, 'utf8');
  console.log('index.html atualizado com sucesso!');
}

atualizarRadar();
