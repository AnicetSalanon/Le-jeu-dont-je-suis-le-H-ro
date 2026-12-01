// == Variables scènes ==

let texteForet = 'Le héros poursuit un ogre monstrueux qui a enlevé la fille du forgeron. Il l\'a suivie jusque dans une forêt dense et inquiétante. Les arbres étouffent la lumière et chaque craquement de branche lui rappelle la présence de l\'ogre et le danger pour la jeune fille. Vous avancez à pas silencieux dans la forêt, vos yeux scrutant chaque ombre. L\'ogre est proche et, quelque part dans cette obscurité, la fille du forgeron est prisonnière. Devant vous, le chemin se divise : à gauche, une caverne sombre et étroite, d\'où s\'échappent des échos inquiétants. À droite, une construction en pierre ancienne, peut-être un fort ou une tour, qui semble encore habitée.';

let texteTour = 'Après avoir choisi le chemin à droite dans la forêt, le héros arrive devant une tour en pierre ancienne. Malgré son apparence abîmée par le temps, la tour semble habité : de la fumée s\'échappe d\'une cheminée branlante, et on entend des craquements venant de l\'intérieur. L\'air est lourd et chargé de tension. L\'ogre pourrait s\'y trouver, et la fille du forgeron être retenue à l\'intérieur ou à proximité. Vous vous tenez devant la tour. Ses murs sont couverts de lierre, et certaines pierres semblent prêtes à tomber. Pourtant, des signes de vie sont présents : une lumière vacille à travers une fenêtre fissurée et de petits bruits proviennent de l\'intérieur. Devant vous, le chemin se divise à nouveau.';

let texteTourFinie = 'Je n\'ai plus rien à faire ici. Je ferais mieux de retourner en arrière ou d\'avancer vers la clairrière';

let textePrairie = 'Après avoir quitté la tour, le héros s\'avance dans une clairière lugubre. Au bout, un lac noir reflète à peine les arbres environnants. Plus il s\'approche, plus l\'obscurité devient oppressante. Vous avancez dans la clairière. Un lac noir se dessine devant vous, et l\'air devient glacial. Soudain, le noir total vous engloutit. Une force invisible vous attire vers le lac…';

let textePrairieLumiere = 'Une épée scintillante surgit du lac, et une femme fantomatique apparaît, vous poussant doucement vers l\'arme. Votre cœur bat à tout rompre, et vous sentez la présence menaçante derrière vous. Au dernier moment, vous réussissez à vous écarter de la femme fantomatique, utilisant un mouvement rapide et précis. La femme s\'empale sur l\'épée à votre place, disparaissant dans un cri silencieux. Vous récupérez l\'épée et l\'ajoutez à votre inventaire, tremblant mais vivant. Sur la droite, vous appercevez une vieille batisse en bois !';

let textePrairieFinie = 'Je n\'ai plus rien à faire ici. Je ferais mieux d\'aller voir la batisse ou de retourner en arrière !';

let textePrairieMort = 'Le noir total l\'engloutit. Le héros meurt mystérieusement, sans jamais savoir ce qui l\'a frappé.';

let texteBat = 'Après avoir traversé le lac et récupéré l\'épée, le héros arrive devant une vieille bâtisse en bois, délabrée par le temps. Les planches grincent sous le vent, et la structure semble prête à s\'effondrer. En s\'approchant, le héros remarque sur la façade une étrange gravure sur la cheminée, qui semble être une énigme. La bâtisse semble abandonnée depuis des décennies. Cependant, en observant de plus près, vous découvrez une énigme gravée sur la pierre de la cheminée : <br /> "Je suis levé pour protéger, <br /> Je repousse ce qui menace. <br /> Sans moi, le courage ne suffit pas. <br /> Qui suis-je ?"';

let texteBatBouclier = 'La cheminée en pierre s\'ouvre lentement, révélant une cachette secrète. À l\'intérieur se trouve un bouclier en acier, que le héros ajoute à son inventaire. Le héros est désormais mieux protégé pour le combat final contre l\'ogre.';

let texteBatFini = 'Je n\'ai plus rien à faire ici. Il va être temps d\'aller voir ce qu\'il se passe dans la grotte !';

let texteBatMort = 'Une force mystérieuse surgit de la bâtisse, et le héros est instantanément désintégré, disparu dans un éclair de lumière noire.';

let texteMagicien = 'Le héros monte tout en haut de la tour. Au sommet, il découvre un magicien étrange, apparemment fou mais bienveillant. Vous atteignez le sommet de la tour. Devant vous se tient un magicien à l\'allure dégingandée, ses vêtements flottant comme animés par un souffle invisible. Il vous sourit et vous invite à vous asseoir. "Ah, enfin un visiteur !", dit-il d\'une voix chantante. "Prenez donc une collation et une boisson chaude, vous en aurez besoin pour la suite." Après quelques instants, le magicien vous conduit vers le balcon. De là, vous apercevez la caverne sombre de la forêt. "Là-bas vit l\'ogre qui a enlevé la fille du forgeron. Il est féroce et la caverne est truffée de pièges. Aucune lumière ne pénètre dans son antre. Si vous voulez survivre et espérer secourir la jeune fille, vous aurez besoin d\'un objet utile… Mais pour l\'obtenir, vous devez répondre à mon énigme :" <br/> "Je ne peux pas être vue, <br/> mais je guide tous les pas. <br/> Sans moi, le voyageur se perd. <br/> Qui suis-je ?"';

let texteMagicienLumiere = 'Le magicien sourit et vous tend un objet magique lumineux (orbe de lumière), ajouté à votre inventaire. Il explique que cet objet permettra d\'éclairer la caverne et d\'éviter les pièges. Le héros redescend en bas de la tour.';

let texteMagicienMort = 'Le visage du magicien se tord, son rire devient hystérique. Il pousse soudain le héros du balcon. Le héros meurt de la chute, fin dramatique immédiate.';

let texteGrotte = 'Le héros se tient devant l\'entrée de la caverne qu\'il avait repérée depuis la tour. L\'air à l\'intérieur est glacial, et une obscurité totale règne à l\'intérieur. Les murs sont humides et le sol irrégulier, et chaque bruit résonne de façon inquiétante. Vous pénétrez dans la caverne. L\'obscurité est totale, et l\'air est lourd. Le moindre pas est dangereux et les échos de vos mouvements vous font frissonner. Vous savez que l\'ogre vit quelque part plus loin.';

let texteGrotteLumiere = 'La caverne s\'illumine grâce à l\'objet lumineux. Vous pouvez voir clairement le chemin, éviter les pièges et avancer sans encombre. La progression vers le cœur de la caverne et l\'ogre devient possible.';

let texteGrotteMort = 'L\'obscurité totale vous empêche de voir quoi que ce soit. Vous avancez, mais votre pied heurte un trou rempli de pics en bois que vous ne pouviez pas voir. Vous tombez et êtes mortellement blessé, vous êtes mort !';

let texteOgre = 'Le héros arrive dans une grande salle humide et sombre, éclairée par le feu de la marmite bouillante. La fille du forgeron est enfermée dans une cage en bois au fond de la salle. L\'ogre, énorme et menaçant, s\'active autour de sa marmite, certainement pour y préparer un repas macabre. Alors que vous entrez dans la pièce, l\'ogre vous voit Il se redresse, massue à la main, et pousse un grondement guttural. "Ah… un invité imprévu ! Vous allez rejoindre votre amie ici !" Il s\'avance vers vous, sa massue prête à frapper. La tension est à son comble…';

let texteOgreVaincu = 'Le héros attaque avec son épée. L\'ogre tente de l\'éviter et lui assène un coup de massue. Grâce au bouclier, le héros bloque le coup puissant. Profitant de l\'ouverture, il contre-attaque et transperce le cœur de l\'ogre avec son épée. L\'ogre s\'effondre, vaincu. Le héros libère la fille du forgeron de sa cage. Elle est saine et sauve, et l\'aventure se termine triomphalement.';

let texteOgreSansArme = 'Le héros tente de se défendre, mais il est complètement désarmé. L\'ogre l\'attrape sans effort, le ligote et le place dans la marmite avec la fille du forgeron.';

let texteOgreSansBouclier = 'Le héros frappe de toutes ses forces avec son épée. L\'ogre esquive habilement et riposte d\'un violent coup de massue, tuant instantanément le héros !';

// == Variables globales ==

let inventory = [];

// == Fonctions globales ==

// Fonction qui affiche la scène de la mort
function mort(texte) {

    // Met à jour l'image
    sceneImage.src = "img/died.jpg";
    sceneImage.alt = "died";

    // Met à jour le texte
    storyText.textContent = texte;

    // Vide les anciens choix
    choices.textContent = "";

    //Ajout du son d'echec
    const sonEchec= new Audio('audio/gameover.mp3');
    sonEchec.play();
}

// Fonction de gestion des images dans l'inventaire

function inventoryImg(item) {
     const inventaire= document.querySelector('#inventory');
     const image = document.createElement('img');
     image.src = "img/" + item + ".png";
     image.alt = item;
  // On ajoute l'image dans l'inventaire
     const verification = inventory.some(nom => nom === item);
     if (verification===true) {
        return
     } else{
        inventaire.appendChild(image);
        //  On sauvegarde 
        inventory.push(item);
     }
    
   //  On sauvegarde 
   

}

// == Fonctions scènes ==

// Fonction qui affiche la scène de la forêt
function sceneForet() {

    // 1. On change l'image pour celle de la forêt
    console.log(sceneImage.src);
    
    sceneImage.src = "img/foret.jpg";
    sceneImage.alt = "foret";

    // 2. On met à jour le texte principal
    storyText.textContent = texteForet;

    // 3. On vide les anciens choix (pour éviter l’accumulation)
    choices.textContent = "";

    // 4. On crée les nouveaux choix
    let choixCaverne = document.createElement('p');
    choixCaverne.textContent = "Aller à gauche vers la caverne obscure";
    choixCaverne.addEventListener("click", ()=>{
        sceneGrotte();
    })

    let choixConstruction = document.createElement('p');
    choixConstruction.textContent = "Aller à droite vers la construction en pierre"
    choixConstruction.addEventListener("click", ()=>{
        sceneTour();
    })
    // 5. On ajoute les choix à la page
    choices.appendChild(choixCaverne);
    choices.appendChild(choixConstruction);

}

// Fonction qui affiche la scène de la tour
function sceneTour() {
    // 1. On change l'image pour celle de la tour
    sceneImage.src = "img/tour.jpg";
    sceneImage.alt = "tour"

    // 2. On met à jour le texte principal
    storyText.textContent = texteTour;

    // 3. On vide les anciens choix (pour éviter l’accumulation)
    choices.textContent = "";

    // 4. On crée les nouveaux choix
    let choixTour = document.createElement('p');
    choixTour.textContent = "À gauche : rentrer dans la tour";
    choixTour.addEventListener("click",()=>{
        sceneMagicien();
    })


    let choixClairiere = document.createElement('p');
    choixClairiere.textContent = "À droite : partir vers la clairière";
    choixClairiere.addEventListener("click",()=>{
        scenePrairie();
    })


    let choixForet = document.createElement('p');
    choixForet.textContent = "En arrière : revenir vers la forêt";
    choixForet.addEventListener("click",()=>{
        sceneForet();
    })

    // 5. On ajoute les choix à la page
    choices.appendChild(choixTour);
    choices.appendChild(choixClairiere);
    choices.appendChild(choixForet);
}

// Fonction qui affiche la scène de la prairie
function scenePrairie() { 
     // 1. On change l'image pour celle de la prairie
    sceneImage.src = "img/prairie.jpg";
    sceneImage.alt = "prairie";

    // 2. On met à jour le texte principal
    storyText.textContent = textePrairie;

    // 3. On vide les anciens choix (pour éviter l’accumulation)
    choices.textContent = "";

    // 4. On crée les nouveaux choix
    let choixBatisse = document.createElement('p');
    choixBatisse.textContent = "Continuer après le lac vers le vieux bâtiment en bois";
    choixBatisse.addEventListener("click",()=>{
        sceneBat();
    })


    let choixTour1 = document.createElement('p');
    choixTour1.textContent = "Retourner en arrière vers la tour";
    choixTour1.addEventListener("click",()=>{
        sceneTour();
    })


    // 5. On ajoute les choix à la page
    choices.appendChild(choixBatisse);
    choices.appendChild(choixTour1);
    
}

// Fonction qui affiche la scène du bâtiment
function sceneBat() {

    inventoryImg('epee');

    // 1. On change l'image pour celle du Batiment
    sceneImage.src = "img/batiment.jpg";
    sceneImage.alt = "batiment";

    // 2. On met à jour le texte principal
    storyText.textContent = texteBat;

    // 3. On vide les anciens choix (pour éviter l’accumulation)
    choices.textContent = "";

    // 4. On crée les nouveaux choix

    // Le choix du casque et ses évènements
    let choixCasque = document.createElement('p');
    choixCasque.textContent = "Le casque";
    choixCasque.addEventListener("click",()=>{
        mort(texteBatMort);
        let rejouer = document.createElement('p');
        rejouer.textContent = "Rejouer";
        rejouer.addEventListener("click", ()=>{
        window.location.reload();
        })
        choices.appendChild(rejouer);


    })

    // Le choix du bouclier et ses évènements
    let choixBouclier = document.createElement('p');
    choixBouclier.textContent = "Le bouclier";
    
    const story = document.querySelector('#story');

    choixBouclier.addEventListener("click",()=>{

        inventoryImg('bouclier');

      storyText.textContent = texteBatBouclier;
      choices.textContent = "";

      let fini = document.createElement('p');
      fini.id= 'fini';
      fini.textContent = texteBatFini;
      story.appendChild(fini);

      let arriere = document.createElement('p');
      arriere.textContent = "Retourner en arrière ";
      arriere.addEventListener("click", ()=>{
        sceneBat()
        fini.textContent="";
      })
      choices.appendChild(arriere);



    })

    // Le choix de l'épée et ses évènements
    let choixEpee = document.createElement('p');
    choixEpee.textContent = "L'épée";
    choixEpee.addEventListener("click",()=>{
        mort(texteBatMort);
        let rejouer = document.createElement('p');
        rejouer.textContent = "Rejouer";
        rejouer.addEventListener("click", ()=>{
        window.location.reload();
        })
        choices.appendChild(rejouer);
        
        
    })

     let arriere = document.createElement('p');
      arriere.textContent = "Retourner en arrière vers la clairière";
      arriere.addEventListener("click", ()=>{
        scenePrairie();
      })
      

    // 5. On ajoute les choix à la page
    choices.appendChild(choixCasque);
    choices.appendChild(choixBouclier);
    choices.appendChild(choixEpee);
    choices.appendChild(arriere);


}

// Fonction qui affiche la scène du magicien
function sceneMagicien() {
     // 1. On change l'image pour celle du Batiment
    sceneImage.src = "img/magicien.jpg";
    sceneImage.alt = "magicien";

    // 2. On met à jour le texte principal
    storyText.textContent = texteMagicien;

    // 3. On vide les anciens choix (pour éviter l’accumulation)
    choices.textContent = "";

    // 4. On crée les nouveaux choix
    let choixVent = document.createElement('p');
    choixVent.textContent = "Le vent";
    choixVent.addEventListener("click",()=>{
        mort (texteMagicienMort);
        let rejouer = document.createElement('p');
        rejouer.textContent = "Rejouer";
        rejouer.addEventListener("click", ()=>{
        window.location.reload();
        })
        choices.appendChild(rejouer);
    })


    let choixLumiere = document.createElement('p');
    choixLumiere.textContent = "La lumière";
    choixLumiere.addEventListener("click",()=>{
        inventoryImg('lumiere');

      storyText.textContent = texteMagicienLumiere;
      choices.textContent = "";

      let choixForet1= document.createElement('p')
      choixForet1.textContent = "Retourner dans la forêt ";
      choixForet1.addEventListener("click",()=>{
        sceneTour();
      })
     let choixCaverne1 = document.createElement('p');
     choixCaverne1.textContent = "Aller vers la plaine";
     choixCaverne1.addEventListener("click",()=>{
        sceneGrotte();
      })

      choices.appendChild(choixForet1);
      choices.appendChild(choixCaverne1);

        
    })


    let choixOmbre = document.createElement('p');
    choixOmbre.textContent = "L'Ombre";
    choixOmbre.addEventListener("click",()=>{
        mort (texteMagicienMort);
        let rejouer = document.createElement('p');
        rejouer.textContent = "Rejouer";
        rejouer.addEventListener("click", ()=>{
        window.location.reload();
        })
        choices.appendChild(rejouer);
        
    })

    // 5. On ajoute les choix à la page
    choices.appendChild(choixVent);
    choices.appendChild(choixLumiere);
    choices.appendChild(choixOmbre);

}

function sceneGrotte() {

    // 1. On change l'image pour celle du Batiment
    sceneImage.src = "img/fond-noir.jpg";
    sceneImage.alt = "obscure";

    // 2. On met à jour le texte principal
    storyText.textContent = texteGrotte;

    // 3. On vide les anciens choix (pour éviter l’accumulation)
    choices.textContent = "";

    //Verifions si le héro à la lumière
    const verification = inventory.includes("lumiere");

setTimeout(() => {
    if (verification === false) {
        mort(texteGrotteMort);
        let rejouer = document.createElement('p');
        rejouer.textContent = "Rejouer";
        rejouer.addEventListener("click", ()=>{
        window.location.reload();
        })
        choices.appendChild(rejouer);
    } else {
        sceneImage.src = "img/grotte.jpg";
        sceneImage.alt = "grotte";

        storyText.textContent = texteGrotteLumiere;

        let choix = document.createElement('p');
        choix.textContent = "Avancer prudemment plus profondément dans la caverne vers l'ogre et la fille du forgeron.";
        choix.addEventListener("click", () => {
            sceneOgre();
        });
        choices.appendChild(choix);
    }
}, 3000);}
function sceneOgre() {
     // 1. On change l'image pour celle du Batiment
    sceneImage.src = "img/ogre.jpg";
    sceneImage.alt = "ogre";

    // 2. On met à jour le texte principal
    storyText.textContent = texteOgre;

    // 3. On vide les anciens choix (pour éviter l’accumulation)
    choices.textContent = "";

    //Les vérifications
    const verificationBouclier =inventory.includes("bouclier");
    const verificationEpee =inventory.includes("epee");
    
    //Son de la victoire
       const sonVictoire= new Audio('audio/game-won.mp3');

     setTimeout(() => {
        if (verificationBouclier===true && verificationEpee===true){
            // Met à jour l'image
            sceneImage.src = "img/victoire.jpg";
            sceneImage.alt = "win";
            sonVictoire.play();

            // Met à jour le texte
            storyText.textContent = texteOgreVaincu;

            // Vide les anciens choix
            choices.textContent = "";
        }else if (verificationEpee===true) {
            mort(texteOgreSansBouclier);
            let rejouer = document.createElement('p');
            rejouer.textContent = "Rejouer";
            rejouer.addEventListener("click", ()=>{
            window.location.reload();
        })
        choices.appendChild(rejouer);
        }else{
            mort(texteOgreSansArme);
            let rejouer = document.createElement('p');
            rejouer.textContent = "Rejouer";
            rejouer.addEventListener("click", ()=>{
            window.location.reload();
            })
        choices.appendChild(rejouer);
        }
      }, 3000);
}
// == Éléments du dom réutilisable ==

let sceneImage = document.querySelector('#scene-image');
let storyText = document.querySelector('#story-text');
let choices = document.querySelector('#choices');

// == Code ==

sceneImage.addEventListener('click', ()=>{
    sceneForet();
})