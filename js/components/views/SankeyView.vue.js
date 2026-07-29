import { addLinks } from './sankey/links.js'
import { addNodes } from './sankey/nodes.js'
import { FLOW_STYLES, LEGEND_ENTRIES } from './sankey/flowStyles.js'

const DURATION = 300;
const margin = { top: 10, right: 10, bottom: 10, left: 10 };

export default {

    template: `
        <div id="sankey-view">
            <h3 class="chart-panel-title">Sankey: where do the 100,000 people end up?</h3>
            <div class="chart-svg-wrap" ref="svgWrap"></div>
            <div class="sankey-legend">
                <div
                    v-for="entry in legendRows"
                    :key="entry.id"
                    class="sankey-legend-row"
                    :class="{ alert: entry.alert, highlighted: highlightedId === entry.id }"
                    @mouseenter="$emit('highlight', entry.id)"
                    @mouseleave="$emit('unhighlight', entry.id)">
                    <span
                        class="sankey-legend-dot"
                        :style="{ background: entry.dotColor, opacity: entry.dotOpacity }">
                    </span>
                    <span>
                        <strong>{{ entry.label }}: {{ entry.count }}</strong>
                        — {{ entry.describe }}
                    </span>
                </div>
            </div>
        </div>`,

    props: {
        graph: { type: Object, required: true },
        stats: { type: Object, required: true },
        highlightedId: { type: String, default: null },
    },

    computed: {
        legendRows() {
            return LEGEND_ENTRIES.map((entry) => {
                const style = FLOW_STYLES[entry.id];
                return {
                    id: entry.id,
                    label: entry.label,
                    describe: entry.describe,
                    alert: entry.alert,
                    count: Math.round(this.stats[entry.countKey]).toLocaleString(),
                    dotColor: style.stroke,
                    dotOpacity: style.opacity,
                };
            });
        },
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
            const wrap = this.$refs.svgWrap;
            const svg = d3.select(wrap).append("svg")
                .append("g")
                .attr("transform",
                    "translate(" + margin.left + "," + margin.top + ")");

            this._sankey = d3.sankey()
                .nodeWidth(15)
                .nodePadding(30);
            this._linksEl = svg.append("g").attr("class", "links");
            this._nodesEl = svg.append("g").attr("class", "nodes");

            window.addEventListener('resize', this.render);
        },

        render() {
            if (!this._sankey) {
                return;
            }
            const wrap = this.$refs.svgWrap;
            const chartWidth = wrap.clientWidth;
            const chartHeight = wrap.clientHeight;
            const width = chartWidth - margin.left - margin.right;
            const height = chartHeight - margin.top - margin.bottom;

            d3.select(wrap).select("svg")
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

            addLinks(this._linksEl, this._sankey, this.graph.links, handlers);
            addNodes(this._nodesEl, this._sankey, this.graph.nodes, width);
        },

        doHighlight(id) {
            const style = FLOW_STYLES[id];
            const baseOpacity = style ? style.opacity : 0.7;
            d3.select("#sankey-view path.link." + id).transition().duration(DURATION)
                .style("stroke-opacity", Math.min(1, baseOpacity + 0.15));
        },

        doUnhighlight(id) {
            const style = FLOW_STYLES[id];
            const baseOpacity = style ? style.opacity : 0.7;
            d3.select("#sankey-view path.link." + id).transition().duration(DURATION)
                .style("stroke-opacity", baseOpacity);
        },
    },
}
