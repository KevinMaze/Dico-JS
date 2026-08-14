console.log('lié')

// => Je veux pouvoir donner la définition d'un mot à mes utilisateur

//   > 1.Récupérer le mot saisi par l'utilisateur
//   > 2.Envoyer le mot à l'API (https://dictionaryapi.dev/)
//   > 3.Récupérer le JSON (la donnée) en lien avec mon mot
//   > 4.J'affiche les informations de mon mot sur ma page (HTML)
//   > 5.Ajouter un lecteur pour écouter la prononciation du mot


let wordToSearch = ''

// Etape 1
const watchSubmit = () => {
  const form = document.querySelector("#form")
  form.addEventListener("submit", (event) => {
    event.preventDefault()
    const data = new FormData(form)
    const wordToSearch = data.get("search")
    apiCall(wordToSearch)
  })
}

 // Etape 2
const apiCall = (word) => {
  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then((response) => response.json()) // Javascrip Objet Notation
    .then((data) => {
      // Etape 3
      const informationNeeded = extractData(data[0])
      renderToHTML[informationNeeded]
    })
    .catch(() => {
      alert("Le mot demandé n'existe pas")
    })
}

const extractData = (data) => {
  // Récupérer le mot
  const word = data.word
  // Ecriture phonétique
  const phonetic = findProps(data.phonetics, "text")
  // Audio
  const pronoun = findProps(data.phonetics, "audio")
  // Définition(s)
  const meanings = data.meanings

  return {
    word: word,
    phonetic: phonetic,
    pronoun: pronoun,
    meanings: meanings
  }
}

const findProps = (array, name) => {
  // Elle parcours un tableau d'objet 
  for (let i = 0; i < array.length; i++) {
    //et cherche si l'objet en cours contiens une certaine propriété
    const currentObjet = array[i]
    const hasProp = currentObjet.hasOwnProperty(name)
    // Alors elle renvoie cette propriété
    if (hasProp) return currentObjet[name]
  }
}

// Etape 4
const renderToHTML = () => {
}



// LANCEMENT PROGRAMME
watchSubmit()


