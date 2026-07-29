import diseaseConsts from './diseaseConsts.js'

export default {
    template: `
         <div id="notes">
              <h3>Understanding Bayesian Reasoning</h3>
              <div class="notes-content">
                  <div class="note-section">
                      <h4>Terminology</h4>
                      <ul>
                          <li><strong>p(<span class="diseased">D</span>)</strong>:
                               prevalence, the base rate (prior).
                           </li>
                           <li><strong>p(<span class="diseased">D</span>|<span class="positive">positive</span>)</strong>:
                               probability of having the disease given a positive test — what we want.
                           </li>
                           <li><strong>p(<span class="positive">positive</span>|<span class="diseased">D</span>)</strong>:
                               test sensitivity.
                           </li>
                           <li><strong>p(<span class="negative">negative</span>|<span class="healthy">H</span>)</strong>:
                               test specificity.
                           </li>
                           <li><strong>p(<span class="positive">positive</span>)</strong>:
                               total probability of testing positive,
                               <span class="formula">{{testPositive.toLocaleString()}} / {{totalPopulation.toLocaleString()}} = {{probPositive}}</span>
                           </li>
                      </ul>
                  </div>

                  <div class="note-section">
                      <h4>Key Insights</h4>
                      <ul>
                           <li>For rare diseases with imperfect tests, a positive result often doesn't mean you likely have the disease.</li>
                           <li>The base rate (prevalence) of the disease significantly affects how we should interpret test results.</li>
                           <li>Test accuracy sets both sensitivity and specificity (assumed equal here), so it influences false positives and false negatives and changes the overlap region in the Venn diagram.</li>
                      </ul>
                  </div>
              </div>
          </div>`,

    props: {
        testPositive: { type: Number, required: true },
        totalPopulation: { type: Number, required: true },
    },

    computed: {
        probPositive() {
            return diseaseConsts.format(this.testPositive / this.totalPopulation, 4);
        },
    },
}
