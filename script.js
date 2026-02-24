function analyze(){

  let resume = document.getElementById("resume").value.toLowerCase();
  let job = document.getElementById("job").value.toLowerCase();

  let resumeWords = resume.split(/\W+/);
  let jobWords = job.split(/\W+/);

  let matchedWords = [];

  for(let word of jobWords){
    if(resumeWords.includes(word) && !matchedWords.includes(word)){
      matchedWords.push(word);
    }
  }

  let matchPercent = ((matchedWords.length / jobWords.length) * 100).toFixed(2);

  document.getElementById("percentage").innerText =
    "Match Percentage: " + matchPercent + "%";

  document.getElementById("matched").innerText =
    "Matched Keywords: " + matchedWords.join(", ");

  let missing = jobWords.filter(w => !matchedWords.includes(w));

  document.getElementById("missing").innerText =
    "Missing Keywords: " + missing.slice(0,10).join(", ");
}
