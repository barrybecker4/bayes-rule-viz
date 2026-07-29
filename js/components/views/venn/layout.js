import circleUtils from '../circleUtils.js'
import diseaseConsts from '../../diseaseConsts.js'
import { pathFunc } from './pathFunc.js'

/** all circles will be relative to the test positive circle */
export const TEST_POS_CIRCLE_RADIUS = 250;
export const POP_LABEL_X = 100;
export const POP_LABEL_Y = 260;

/**
 * @param {Object} stats - SimulationStats
 * @param {number} totalPopulation
 * @param {number} chartWidth
 * @param {number} chartHeight
 */
export function computeVennLayout(stats, totalPopulation, chartWidth, chartHeight) {
    const chartWidthD2 = chartWidth / 2;
    const chartHeightD2 = chartHeight / 2 + 30;

    const numPositiveAndDiseased = stats.testPositiveAndDiseased;
    const numPositiveAndHealthy = stats.testPositiveButHealthy;
    const testNegButDiseased = Math.round(stats.testNegButDiseased);
    const numDiseased = testNegButDiseased + numPositiveAndDiseased;
    const numPositive = numPositiveAndDiseased + numPositiveAndHealthy;

    const testPositiveRad = TEST_POS_CIRCLE_RADIUS;
    const scaleFactor = Math.sqrt(totalPopulation / numPositive);
    const diseasedRad = testPositiveRad * Math.sqrt(numDiseased / numPositive);
    const popRad = testPositiveRad * scaleFactor;
    const diseaseArea = Math.PI * diseasedRad * diseasedRad;
    const overlap = (numPositiveAndDiseased / numDiseased) * diseaseArea;

    const distance = circleUtils.findCircleSeparation({
        radiusA: testPositiveRad,
        radiusB: diseasedRad,
        overlap: overlap,
    });

    const centerX = chartWidthD2 + testPositiveRad - 180;
    const diseasedCenterY = chartHeightD2 - distance;
    const popCircleCenterX = Math.max(chartWidthD2 - popRad, 0) + popRad + 40;

    return {
        chartWidthD2,
        chartHeightD2,
        centerX,
        diseasedCenterY,
        popCircleCenterX,
        testPositiveRad,
        diseasedRad,
        popRad,
        numPositiveAndDiseased,
        numPositiveAndHealthy,
        testNegButDiseased,
        numDiseased,
        numPositive,
    };
}

/**
 * Apply layout values to the venn SVG.
 * @param {Object} svg - d3 selection of root svg
 * @param {ReturnType<typeof computeVennLayout>} layout
 * @param {number} chartHeight
 */
export function applyVennLayout(svg, layout, chartHeight) {
    const {
        chartHeightD2, centerX, diseasedCenterY, popCircleCenterX,
        testPositiveRad, diseasedRad, popRad,
        numPositiveAndDiseased, numPositiveAndHealthy,
        testNegButDiseased, numDiseased, numPositive,
    } = layout;

    svg.selectAll("circle.healthy--test-negative-healthy")
        .attr("cx", popCircleCenterX)
        .attr("cy", chartHeightD2)
        .attr("r", popRad);

    const rot = 180 / Math.PI * Math.asin(popRad / popCircleCenterX);
    const diseasedTop = diseasedCenterY - diseasedRad;

    svg.selectAll("text.venn-label.positive")
        .attr("x", centerX - 30)
        .attr("y", 0.7 * chartHeight);
    svg.selectAll("text.venn-label.diseased")
        .attr("x", centerX + 30)
        .attr("y", diseasedTop - 5);

    svg.selectAll("line.venn-line.diseased")
        .attr("x1", centerX)
        .attr("y1", diseasedTop + 1)
        .attr("x2", centerX + 29)
        .attr("y2", diseasedTop - 10);
    svg.selectAll("text.venn-label.population")
        .attr("transform", "rotate(" + -rot + " " + POP_LABEL_X + " " + POP_LABEL_Y + ")");

    svg.selectAll("circle.test-positive-circle")
        .attr("cx", centerX)
        .attr("cy", chartHeightD2)
        .attr("r", testPositiveRad);

    svg.selectAll("circle.diseased-circle")
        .attr("cx", centerX)
        .attr("cy", diseasedCenterY)
        .attr("r", diseasedRad);

    const pdPath = svg.selectAll("path.diseased--test-positive");
    const pctDiseasedGivenPositive = diseaseConsts.format(100 * numPositiveAndDiseased / numPositive, 2);
    pdPath.attr("d", pathFunc(centerX, chartHeightD2, testPositiveRad,
        centerX, diseasedCenterY, diseasedRad, 0, 1, 1, 1));
    pdPath.select("title").text(numPositiveAndDiseased.toLocaleString() +
        " (" + pctDiseasedGivenPositive + "%) " + " of the " +
        numPositive.toLocaleString() +
        " that tested positive\nactually have the disease.");

    const ndPath = svg.selectAll("path.diseased--test-negative-diseased");
    ndPath.attr("d", pathFunc(centerX, chartHeightD2, testPositiveRad,
        centerX, diseasedCenterY, diseasedRad, 0, 1, 0, 0));
    ndPath.select("title").text(testNegButDiseased.toLocaleString() + " out of "
        + numDiseased.toLocaleString() + "\nwith the disease test negative.");

    const phPath = svg.selectAll("path.healthy--test-positive");
    phPath.attr("d", pathFunc(centerX, chartHeightD2, testPositiveRad,
        centerX, diseasedCenterY, diseasedRad, 1, 0, 1, 1));
    phPath.select("title")
        .text(numPositiveAndHealthy.toLocaleString() + " are healthy out of the\n" +
            numPositive.toLocaleString() + " that tested positive.");
}
