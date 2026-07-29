import { initVennSvg } from './venn/initSvg.js'
import { computeVennLayout, applyVennLayout } from './venn/layout.js'
import { doHighlight, doUnhighlight } from './venn/highlight.js'

export default {

    template: `<div id="venn-diagram-view"></div>`,

    props: {
        stats: { type: Object, required: true },
        totalPopulation: { type: Number, required: true },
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
        stats: {
            handler() {
                this.render();
            },
            deep: true,
        },
        highlightedId(newId, oldId) {
            if (oldId) {
                doUnhighlight(oldId);
            }
            if (newId) {
                doHighlight(newId);
            }
        },
    },

    methods: {
        init() {
            const handlers = {
                emitHighlight: (id) => this.$emit('highlight', id),
                emitUnhighlight: (id) => this.$emit('unhighlight', id),
            };
            initVennSvg(this.$el, this.totalPopulation, handlers);
            window.addEventListener('resize', this.render);
        },

        render() {
            const el = this.$el;
            const chartWidth = el.clientWidth;
            const chartHeight = el.clientHeight;

            const svg = d3.select("#" + el.id + " svg")
                .attr("width", chartWidth)
                .attr("height", chartHeight);

            const layout = computeVennLayout(this.stats, this.totalPopulation, chartWidth, chartHeight);
            applyVennLayout(svg, layout, chartHeight);
        },
    },
}
