function generateExcuse() {

    const situation = document.getElementById("situation").value;
    const tone = document.getElementById("tone").value;

    const excuseText = document.getElementById("excuse");

    excuseText.innerText = "Creating your excuse...";

    setTimeout(() => {

        let excuse = "";

        if (tone === "funny") {

            excuse = `I sincerely apologize for being ${situation}. 
            My brain apparently decided to take an unexpected holiday. 😂`;

        } else if (tone === "professional") {

            excuse = `I apologize for ${situation}. 
            An unexpected situation prevented me from completing my responsibility on time. 
            I appreciate your understanding.`;

        } else if (tone === "dramatic") {

            excuse = `Everything was going perfectly... until fate decided otherwise. 
            Unfortunately, this is why I ended up ${situation}. 🎭`;

        } else {

            excuse = `I had a completely unexpected adventure that resulted in me ${situation}. 
            I promise it was not part of the original plan! ✨`;

        }

        excuseText.innerText = excuse;

    }, 700);
}


function copyExcuse() {

    const excuse = document.getElementById("excuse").innerText;

    navigator.clipboard.writeText(excuse);

    alert("Excuse copied! 📋");

}