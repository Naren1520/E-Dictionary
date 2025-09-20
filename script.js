const form = document.querySelector("form");
const resultDiv = document.querySelector("#result");

form.addEventListener("submit", (e)=>{
    e.preventDefault(); // Prevent form submission
    getWordInfo(form.elements[0].value);

});

const getWordInfo = async (word) => {
    try{
    resultDiv.innerHTML = `<h3>Fetching data...</h3>`;
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`); //free dictionary api
    const data = await response.json();
    let definitions = data[0].meanings[0].definitions;

    resultDiv.innerHTML = `
    <h2><strong>Word:</strong> ${data[0].word}</h2>
        <p class="partOfSpeech">${data[0].meanings[0].partOfSpeech}</p>
        <p><strong>Meaning:</strong> ${definitions[0].definition === undefined ? "No definition available" : definitions[0].definition}</p>
        <p><strong>Example:</strong> ${definitions[0].example === undefined ? "No example available" : definitions[0].example}</p>
        <p><strong>Synonyms:</strong> ${definitions[0].synonyms.length > 0 ? definitions[0].synonyms.join(", ") : "No synonyms available"}</p>
        <p><strong>Antonyms:</strong> ${definitions[0].antonyms.length > 0 ? definitions[0].antonyms.join(", ") : "No antonyms available"}</p>
        `;

        // Pronunciation
        let pronunciationHtml = "";
        if (data[0].phonetics && data[0].phonetics.length > 0) {
            const phonetic = data[0].phonetics[0];
            if (phonetic.text) {
                pronunciationHtml += `<p><strong>Pronunciation:</strong> ${phonetic.text}</p>`;
            }
                        if (phonetic.audio) {
                                // Custom audio player with only play/pause
                                pronunciationHtml += `
                                <div class="pronunciation-audio">
                                    <button onclick="this.nextElementSibling.paused ? this.nextElementSibling.play() : this.nextElementSibling.pause()" style="background: rgb(24, 10, 82); color: rgb(236, 238, 239); border: none; border-radius: 4px; padding: 2px 8px; margin-right: 6px; cursor: pointer;">Play/Pause</button>
                                    <audio src='${phonetic.audio}' style='width:80px; vertical-align:middle;'></audio>
                                </div>`;
                        }
        }
        resultDiv.innerHTML += pronunciationHtml;

        //read more
    resultDiv.innerHTML += `<div id="readMore"><a href="${data[0].sourceUrls[0]}" target="_blank">Read more</a></div>`;
    }
    catch(error){
        resultDiv.innerHTML= `<p>Sorry, we couldn't find the word you were looking for. Please try again.</p>`;
    }
}