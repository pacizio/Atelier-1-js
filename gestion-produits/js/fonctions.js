export function rechercherProduits(tab,id){
let res= tab.find(p=>p.id==id);
console.log(res);

}
export function trierProduits(tab){
 let res = tab.sort((a,b)=>a.prix-b.prix);
 console.log(res);
}

export function afficherMessage(){
    document.write("Hello, World !")
}