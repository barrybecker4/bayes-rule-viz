import { getGradientLinkId, getLinkId } from './colorScale.js'

/**
 * Bind and draw sankey links.
 * @param {Object} linksEl - d3 selection for links group
 * @param {Object} sankey - d3 sankey layout
 * @param {Array} graphLinks - graph links
 * @param {{ emitHighlight: Function, emitUnhighlight: Function }} handlers
 */
export function addLinks(linksEl, sankey, graphLinks, handlers) {
    const links = linksEl.selectAll(".link").data(graphLinks, getGradientLinkId);

    links.enter()
        .append("path")
        .on("mouseover", function (d) {
            handlers.emitHighlight(getLinkId(d));
        })
        .on("mouseout", function (d) {
            handlers.emitUnhighlight(getLinkId(d));
        })
        .attr("class", function (d) { return "link " + getLinkId(d); })
        .style("stroke-opacity", 0.3)
        .append("title");

    const path = sankey.link();
    links
        .attr("d", path)
        .style("stroke", function (d) {
            return "url(#" + getGradientLinkId(d) + ")";
        })
        .style("stroke-width", function (d) {
            return Math.max(1, d.dy);
        })
        .sort(function (a, b) {
            return b.dy - a.dy;
        });

    links.selectAll("path title")
        .text(function (d) {
            const data = d3.select(this.parentNode).datum();
            return d.source.name + " -> " + d.target.name + " (" + data.value.toLocaleString() + " people)";
        });
}
