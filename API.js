document.getElementById("loadDataBtn").addEventListener("click", loadData);

function loadData() {
    fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5")
        .then(response => response.json())
        .then(data => {
            let output = "";
            data.forEach(coin => {
                output += `
                    <div class="card">
                        <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
                        <p>Price: $${coin.current_price}</p>
                        <p>Market Cap: $${coin.market_cap.toLocaleString()}</p>
                        <p>24h Change: ${coin.price_change_percentage_24h.toFixed(2)}%</p>
                    </div>
                `;
            });
            document.getElementById("output").innerHTML = output;
        })
        .catch(error => console.log("Error fetching data:", error));
}