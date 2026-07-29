import diseaseConsts from '../../diseaseConsts.js'
import { POP_LABEL_X, POP_LABEL_Y } from './layout.js'

const margin = { top: 10, bottom: 10, left: 10 };

/**
 * Build the initial SVG structure for the venn diagram.
 * @param {HTMLElement} el - component root element
 * @param {number} totalPopulation
 * @param {{ emitHighlight: Function, emitUnhighlight: Function }} handlers
 */
export function initVennSvg(el, totalPopulation, handlers) {
    const rootSvg = d3.selectAll("#" + el.id).append("svg");

    const svg = rootSvg.append("g")
        .attr("transform",
            "translate(" + margin.left + "," + margin.top + ")");

    svg.append("circle")
        .attr("class", diseaseConsts.HEALTHY_TEST_NEG)
        .attr("fill-opacity", 0.3)
        .attr("fill", diseaseConsts.TEST_NEG_HEALTHY_COLOR)
        .on("mouseover", function () {
            handlers.emitHighlight(diseaseConsts.HEALTHY_TEST_NEG);
        })
        .on("mouseout", function () {
            handlers.emitUnhighlight(diseaseConsts.HEALTHY_TEST_NEG);
        })
        .append("title").text("The whole population of " + totalPopulation.toLocaleString() +
            " people. \nThose outside the red circle are healthy");

    svg.append("text")
        .attr("class", "venn-label population")
        .attr("x", POP_LABEL_X)
        .attr("y", POP_LABEL_Y)
        .text("Whole Population");

    svg.append("circle")
        .attr("class", "test-positive-circle")
        .attr("fill-opacity", 0.2)
        .attr("fill", diseaseConsts.POSITIVE_COLOR);

    svg.append("text")
        .attr("class", "venn-label diseased")
        .text("Diseased");
    svg.append("line")
        .attr("class", "venn-line diseased");

    svg.append("circle")
        .attr("class", "diseased-circle")
        .attr("fill-opacity", 0.1).attr("fill", diseaseConsts.DISEASED_COLOR)
        .append("title");

    svg.append("path")
        .attr("class", diseaseConsts.DISEASED_TEST_POS)
        .attr("fill-opacity", 0.4)
        .attr("fill", diseaseConsts.DISEASED_TEST_POS_COLOR)
        .on("mouseover", function () {
            handlers.emitHighlight(diseaseConsts.DISEASED_TEST_POS);
        })
        .on("mouseout", function () {
            handlers.emitUnhighlight(diseaseConsts.DISEASED_TEST_POS);
        })
        .append("title");

    svg.append("path")
        .attr("class", diseaseConsts.DISEASED_TEST_NEG)
        .attr("fill-opacity", 0.5)
        .attr("fill", diseaseConsts.TEST_NEG_DISEASED_COLOR)
        .on("mouseover", function () {
            handlers.emitHighlight(diseaseConsts.DISEASED_TEST_NEG);
        })
        .on("mouseout", function () {
            handlers.emitUnhighlight(diseaseConsts.DISEASED_TEST_NEG);
        })
        .append("title");

    svg.append("path")
        .attr("class", diseaseConsts.HEALTHY_TEST_POS)
        .attr("fill-opacity", 0.1)
        .attr("fill", diseaseConsts.HEALTHY_TEST_POS_COLOR)
        .on("mouseover", function () {
            handlers.emitHighlight(diseaseConsts.HEALTHY_TEST_POS);
        })
        .on("mouseout", function () {
            handlers.emitUnhighlight(diseaseConsts.HEALTHY_TEST_POS);
        })
        .append("title");

    svg.append("text")
        .attr("class", "venn-label positive")
        .text("Tested Positive");
}
