const productsDiv = document.getElementById("products");

fetch("https://fakestoreapi.com/products")
        .then((response) => response.json())
  .then((products) => {
      products.forEach((item) => {
      const card = document.createElement("div");
     
          const title = document.createElement("h3");
      title.textContent = item.title;
 
         const img = document.createElement("img");
        img.src = item.image;
        img.width = 150;

        const description = document.createElement("p");
       description.textContent = item.description;

       const price = document.createElement("p");
       price.textContent = "Price: $" + item.price;

        card.append(title, img, description, price);
         productsDiv.appendChild(card);
      });
   })
    .catch((error) => {
      console.error("Ошибка:", error);
    });
