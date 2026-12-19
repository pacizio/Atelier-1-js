const reponse = await fetch("https://fakestoreapi.com/products");
const data = await reponse.json();
export const produits = data.map(item => ({ id: item.id, nom: item.title, prix: item.price, categorie: item.category, image: item.image }));

