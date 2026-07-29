import diseaseConsts from '../diseaseConsts.js'

export default {

    template: `<div>
       <table class="bayes-rule-exp" align="center" cellpadding="0" cellspacing="0">
           <tr>
               <td rowspan="2" nowrap="nowrap">
                   p(<span class="diseased">D</span> | <span class="positive">positive</span>)&nbsp; = &nbsp;
               </td>
               <td class="numerator">
                   p(<span class="diseased">D</span>) &nbsp; p(<span class="positive">positive</span> | <span class="diseased">D</span>)
               </td>
               <td rowspan="2" nowrap="nowrap"> &nbsp; = &nbsp;</td>
               <td class="numerator"><span class="prob-diseased">
                   {{probDiseasedTxt}}</span> * <span class="prob-pos-given-diseased">{{probPositiveGivenDiseasedTxt}}</span>
               </td>
               <td rowspan="2" nowrap="nowrap"> &nbsp; = &nbsp;</td>
               <td rowspan="2" width="100%">
                   <span class="prob-diseased-result">{{probDiseasedGivenPositiveTxt}}</span>&nbsp; chance that you are infected.
                   <span class="prob-diseased-worry" :style='{color: worryAttrs.color}'>{{worryAttrs.howMuch}}</span>
               </td>
           </tr>
           <tr>
               <td class="upper_line">p(<span class="positive">positive</span>)</td>
               <td class="upper_line"><span class="prob-positive">{{probPositiveTxt}}</span></td>
           </tr>
       </table>
   </div>`,

    props: {
        stats: { type: Object, required: true },
        totalPopulation: { type: Number, required: true },
    },

    computed: {
        numPositiveAndDiseased() {
            return this.stats.testPositiveAndDiseased;
        },
        numPositiveAndHealthy() {
            return this.stats.testPositiveButHealthy;
        },
        numDiseased() {
            return this.stats.testNegButDiseased + this.numPositiveAndDiseased;
        },
        numPositive() {
            return this.numPositiveAndDiseased + this.numPositiveAndHealthy;
        },
        probPositiveGivenDiseased() {
            return this.numPositiveAndDiseased / this.numDiseased;
        },
        probDiseasedTxt() {
            return diseaseConsts.format(this.numDiseased / this.totalPopulation, 5);
        },
        probPositiveTxt() {
            return diseaseConsts.format(this.numPositive / this.totalPopulation, 4);
        },
        probPositiveGivenDiseasedTxt() {
            return diseaseConsts.format(this.probPositiveGivenDiseased, 4);
        },
        probDiseasedGivenPositive() {
            return (100 * this.numDiseased * this.probPositiveGivenDiseased) / this.numPositive;
        },
        probDiseasedGivenPositiveTxt() {
            return diseaseConsts.format(this.probDiseasedGivenPositive, 2) + "%  ";
        },
        worryAttrs() {
            let howMuch = "Panic!!!";
            let color = "#dd0000";
            const prob = this.probDiseasedGivenPositive;

            if (prob <= 5) {
                howMuch = "Don't worry at all!";
                color = "#00dd00";
            } else if (prob <= 10) {
                howMuch = "Don't worry.";
                color = "#22cc00";
            } else if (prob <= 15) {
                howMuch = "Perhaps you should worry a little...";
                color = "#77aa00";
            } else if (prob <= 20) {
                howMuch = "Be concerned, but don't panic.";
                color = "#997700";
            } else if (prob <= 50) {
                howMuch = "You should worry.";
                color = "#bb6600";
            } else if (prob <= 80) {
                howMuch = "Yes, you should be very worried.";
                color = "#cc3300";
            }
            return { howMuch, color };
        },
    },
}
