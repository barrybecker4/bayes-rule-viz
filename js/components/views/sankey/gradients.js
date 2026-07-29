import { getGradientLinkId, nodeColor } from './colorScale.js'

/**
 * Add or update linear gradients for sankey links.
 * @param {Object} defs - d3 selection of defs element
 * @param {Array} links - graph links
 */
export function addColorGradients(defs, links) {
    const grads = defs.selectAll("linearGradient")
        .data(links, getGradientLinkId);

    grads.enter().append("linearGradient")
        .attr("id", getGradientLinkId)
        .attr("gradientUnits", "userSpaceOnUse");

    grads.html("")
        .append("stop")
        .attr("offset", "0%")
        .attr("stop-color", function (d) {
            return nodeColor((+d.source.x <= +d.target.x) ? d.source : d.target);
        });

    grads.append("stop")
        .attr("offset", "100%")
        .attr("stop-color", function (d) {
            return nodeColor((+d.source.x > +d.target.x) ? d.source : d.target);
        });
}
