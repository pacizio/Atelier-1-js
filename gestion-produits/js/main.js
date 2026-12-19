import { produits } from "./produit.js";
import {rechercherProduits,trierProduits} from "./fonctions.js";
import {afficherMessage} from "./fonctions.js";

rechercherProduits(produits,2);
trierProduits(produits);
afficherMessage();