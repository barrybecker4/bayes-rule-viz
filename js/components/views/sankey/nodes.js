import { nodeColor } from './colorScale.js'

const DURATION = 300;

/**
 * Bind and draw sankey nodes.
 * @param {Object} nodesEl - d3 selection for nodes group
 * @param {Object} sankey - d3 sankey layout
 * @param {Array} graphNodes - graph nodes
 * @param {number} chartWidth - usable chart width (for label anchoring)
 */
export function addNodes(nodesEl, sankey, graphNodes, chartWidth) {
    const nodes = nodesEl.selectAll(".node").data(graphNodes);
    const nodeEnter = nodes.enter();

    const nodeG = nodeEnter.append("g")
        .attr("class", "node");

    nodes.attr("transform", function (d) {
        return "translate(" + d.x + "," + d.y + ")";
    });

    nodeG.append("rect")
        .attr("width", sankey.nodeWidth())
        .style("fill", nodeColor)
        .style("fill-opacity", 0.5)
        .style("stroke", function (d) {
            return d3.rgb(d.color).darker(1);
        })
        .on("mouseover", function () {
            d3.select(this).transition("tooltip").duration(DURATION)
                .style("fill-opacity", 0.9);
        })
        .on("mouseout", function () {
            d3.select(this).transition("tooltip").duration(DURATION)
                .style("fill-opacity", 0.5);
        })
        .append("title");

    nodes.select("rect title")
        .text(function (d) {
            return d.name + "\n" + d.value.toLocaleString();
        });

    nodes.select("rect")
        .attr("height", function (d) {
            return d.dy;
        });

    nodeG.append("text")
        .attr("x", -6)
        .attr("dy", ".35em")
        .attr("text-anchor", "end")
        .attr("transform", null)
        .text(function (d) {
            return d.name;
        })
        .filter(function (d) {
            return d.x < chartWidth / 2;
        })
        .attr("x", 6 + sankey.nodeWidth())
        .attr("text-anchor", "start");

    nodes.select("text")
        .attr("y", function (d) {
            return d.dy / 2;
        });
}
