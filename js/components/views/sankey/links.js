import { getLinkId } from './colorScale.js'
import { flowStyleFor } from './flowStyles.js'
import floatingTooltip from '../floatingTooltip.js'

/**
 * @param {{ source: { name: string }, target: { name: string }, value: number }} d
 * @returns {string}
 */
function linkTooltipText(d) {
    const id = getLinkId(d);
    const count = Math.round(d.value).toLocaleString();
    switch (id) {
        case "diseased--test-positive":
            return "True positive: " + count + " — has the disease, tests positive";
        case "diseased--test-negative":
            return "False negative: " + count + " — has the disease, tests negative (missed!)";
        case "healthy--test-positive":
            return "False positive: " + count + " — healthy, tests positive";
        case "healthy--test-negative":
            return "True negative: " + count + " — healthy, tests negative";
        default:
            return d.source.name + " → " + d.target.name + ": " + count + " people";
    }
}

/**
 * Bind and draw sankey links colored by test outcome.
 * @param {Object} linksEl - d3 selection for links group
 * @param {Object} sankey - d3 sankey layout
 * @param {Array} graphLinks - graph links
 * @param {{ emitHighlight: Function, emitUnhighlight: Function }} handlers
 */
export function addLinks(linksEl, sankey, graphLinks, handlers) {
    const path = sankey.link();

    // Dashed red underlay for false-negative outline
    const outlines = linksEl.selectAll(".link-outline").data(
        graphLinks.filter(function (d) {
            return !!flowStyleFor(getLinkId(d)).dashedOutline;
        }),
        getLinkId
    );

    outlines.enter()
        .append("path")
        .attr("class", function (d) { return "link-outline " + getLinkId(d); })
        .style("fill", "none")
        .style("pointer-events", "none");

    outlines.exit().remove();

    outlines
        .attr("d", path)
        .style("stroke", function (d) {
            return flowStyleFor(getLinkId(d)).dashedOutline.color;
        })
        .style("stroke-width", function (d) {
            return Math.max(0, d.dy) + 2.5;
        })
        .style("stroke-dasharray", function (d) {
            return flowStyleFor(getLinkId(d)).dashedOutline.dasharray;
        })
        .style("stroke-opacity", 0.9);

    const links = linksEl.selectAll(".link").data(graphLinks, getLinkId);

    links.enter()
        .append("path")
        .attr("class", function (d) { return "link " + getLinkId(d); })
        .style("fill", "none")
        .on("mouseover", function (d) {
            handlers.emitHighlight(getLinkId(d));
            floatingTooltip.show(linkTooltipText(d), d3.event.clientX, d3.event.clientY);
        })
        .on("mousemove", function () {
            floatingTooltip.move(d3.event.clientX, d3.event.clientY);
        })
        .on("mouseout", function (d) {
            handlers.emitUnhighlight(getLinkId(d));
            floatingTooltip.hide();
        });

    links.exit().remove();

    links
        .attr("d", path)
        .style("stroke", function (d) {
            return flowStyleFor(getLinkId(d)).stroke;
        })
        .style("stroke-opacity", function (d) {
            return flowStyleFor(getLinkId(d)).opacity;
        })
        .style("stroke-width", function (d) {
            return Math.max(0, d.dy);
        })
        .sort(function (a, b) {
            return b.dy - a.dy;
        });
}
