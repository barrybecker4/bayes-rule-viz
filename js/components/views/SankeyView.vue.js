import { addColorGradients } from './sankey/gradients.js'
import { addLinks } from './sankey/links.js'
import { addNodes } from './sankey/nodes.js'

const DURATION = 300;
const margin = { top: 10, right: 10, bottom: 10, left: 10 };

export default {

    template: `<div id="sankey-view"></div>`,

    props: {
        graph: { type: Object, required: true },
        highlightedId: { type: String, default: null },
    },

    mounted() {
        this.init();
        this.render();
    },

    beforeDestroy() {
        window.removeEventListener('resize', this.render);
    },

    watch: {
        graph: {
            handler() {
                this.render();
            },
            deep: true,
        },
        highlightedId(newId, oldId) {
            if (oldId) {
                this.doUnhighlight(oldId);
            }
            if (newId) {
                this.doHighlight(newId);
            }
        },
    },

    methods: {
        init() {
            const svg = d3.selectAll("#sankey-view").append("svg")
                .append("g")
                .attr("transform",
                    "translate(" + margin.left + "," + margin.top + ")");

            // Keep D3 objects off Vue's reactive data() — observing them breaks selections
            this._sankey = d3.sankey()
                .nodeWidth(15)
                .nodePadding(30);
            this._defs = svg.append("defs");
            this._linksEl = svg.append("g");
            this._nodesEl = svg.append("g");

            window.addEventListener('resize', this.render);
        },

        render() {
            if (!this._sankey) {
                return;
            }
            const el = this.$el;
            const chartWidth = el.clientWidth;
            const chartHeight = el.clientHeight;
            const width = chartWidth - margin.left - margin.right;
            const height = chartHeight - margin.top - margin.bottom;

            d3.select("#" + el.id + " svg")
                .attr("width", chartWidth)
                .attr("height", chartHeight);

            this._sankey
                .size([width, height])
                .nodes(this.graph.nodes)
                .links(this.graph.links)
                .layout(0);

            const handlers = {
                emitHighlight: (id) => this.$emit('highlight', id),
                emitUnhighlight: (id) => this.$emit('unhighlight', id),
            };

            addColorGradients(this._defs, this.graph.links);
            addLinks(this._linksEl, this._sankey, this.graph.links, handlers);
            addNodes(this._nodesEl, this._sankey, this.graph.nodes, width);
        },

        doHighlight(id) {
            d3.select("#sankey-view ." + id).transition().duration(DURATION)
                .style("stroke-opacity", function (d) {
                    return d.target.node == "4" ? 0.45 : 0.7;
                });
        },

        doUnhighlight(id) {
            d3.select("#sankey-view ." + id).transition().duration(DURATION)
                .style("stroke-opacity", 0.3);
        },
    },
}
