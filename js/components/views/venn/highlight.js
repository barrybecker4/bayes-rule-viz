import diseaseConsts from '../../diseaseConsts.js'

const DURATION = 300;

function getSvg() {
    return d3.select("#venn-diagram-view svg");
}

/**
 * @param {string} id - region id from diseaseConsts
 */
export function doHighlight(id) {
    const styles = {};
    const svg = getSvg();
    switch (id) {
        case diseaseConsts.HEALTHY_TEST_NEG:
            styles.fillOpacity = 0.4;
            styles.strokeWidth = 3;
            styles.strokeOpacity = 0.6;
            break;
        case diseaseConsts.DISEASED_TEST_POS:
            styles.fillOpacity = 1.0;
            styles.strokeWidth = 1;
            styles.strokeOpacity = 1.0;
            svg.select("circle.test-positive-circle").transition("tooltip").duration(DURATION)
                .attr("fill-opacity", 0.4)
                .style("stroke", "black")
                .style("stroke-width", 1)
                .style("stroke-opacity", 0.3);
            break;
        case diseaseConsts.HEALTHY_TEST_POS:
            styles.fillOpacity = 0.5;
            styles.strokeWidth = 1;
            styles.strokeOpacity = 1.0;
            svg.select("circle.test-positive-circle").transition("tooltip").duration(DURATION)
                .style("stroke", "black")
                .style("stroke-width", 2)
                .style("stroke-opacity", 0.7);
            break;
        case diseaseConsts.DISEASED_TEST_NEG:
            styles.fillOpacity = 1.0;
            styles.strokeWidth = 1;
            styles.strokeOpacity = 1.0;
            svg.select("circle.diseased-circle").transition("tooltip").duration(DURATION)
                .style("stroke", "black")
                .style("stroke-width", 1)
                .style("stroke-opacity", 0.3);
            break;
        default:
            throw "Unexpected style: " + id;
    }
    d3.select("#venn-diagram-view ." + id).transition().duration(DURATION)
        .style("stroke", "black")
        .style("fill-opacity", styles.fillOpacity)
        .style("stroke-width", styles.strokeWidth)
        .style("stroke-opacity", styles.strokeOpacity);
}

/**
 * @param {string} id - region id from diseaseConsts
 */
export function doUnhighlight(id) {
    const styles = {};
    const svg = getSvg();
    switch (id) {
        case diseaseConsts.HEALTHY_TEST_NEG:
            styles.fillOpacity = 0.3;
            styles.strokeWidth = 0;
            styles.strokeOpacity = 0.0;
            break;
        case diseaseConsts.DISEASED_TEST_POS:
            styles.fillOpacity = 0.2;
            styles.strokeWidth = 0;
            styles.strokeOpacity = 0.0;
            svg.select("circle.test-positive-circle").transition("tooltip").duration(DURATION)
                .attr("fill-opacity", 0.3)
                .style("stroke-width", 0)
                .style("stroke-opacity", 0.0);
            break;
        case diseaseConsts.HEALTHY_TEST_POS:
            styles.fillOpacity = 0.1;
            styles.strokeWidth = 0;
            styles.strokeOpacity = 0.0;
            svg.select("circle.test-positive-circle").transition("tooltip").duration(DURATION)
                .style("stroke-width", 0)
                .style("stroke-opacity", 0.0);
            break;
        case diseaseConsts.DISEASED_TEST_NEG:
            styles.fillOpacity = 0.5;
            styles.strokeWidth = 0;
            styles.strokeOpacity = 0.0;
            svg.select("circle.diseased-circle").transition("tooltip").duration(DURATION)
                .style("stroke-width", 0)
                .style("stroke-opacity", 0.0);
            break;
        default:
            throw "Unexpected style: " + id;
    }
    d3.select("#venn-diagram-view ." + id).transition().duration(DURATION)
        .style("stroke", "none")
        .style("fill-opacity", styles.fillOpacity)
        .style("stroke-width", styles.strokeWidth)
        .style("stroke-opacity", styles.strokeOpacity);
}
