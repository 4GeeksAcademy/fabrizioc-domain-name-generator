import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  const pronouns = ['the', 'our', 'my'];
  const adjs = ['great', 'big', 'cool'];
  const nouns = ['jogger', 'racoon', 'developer', 'coder'];
  const extensions = ['.com', '.net', '.us', '.io'];

  for (let pronoun of pronouns) {
    for (let adj of adjs) {
      for (let noun of nouns) {
        for (let ext of extensions) {
          const domain = `${pronoun}${adj}${noun}${ext}`;
          console.log(domain);

          const extWithoutDot = ext.slice(1);
          if (noun.endsWith(extWithoutDot)) {
            const hackedNoun = noun.slice(0, -extWithoutDot.length);
            const hackedDomain = `${pronoun}${adj}${hackedNoun}${ext}`;
            console.log(hackedDomain);
          }
        }
      }
    }
  }
};