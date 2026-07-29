import diseaseConsts from '../../diseaseConsts.js'

/**
 * Single source of truth for Sankey flow ribbon paint + legend dots.
 * @type {Record<string, { stroke: string, opacity: number, dashedOutline?: { color: string, dasharray: string } }>}
 */
export const FLOW_STYLES = {
    [diseaseConsts.DISEASED_TEST_POS]: {
        stroke: diseaseConsts.TRUE_POSITIVE_COLOR,
        opacity: 0.85,
    },
    [diseaseConsts.HEALTHY_TEST_POS]: {
        stroke: diseaseConsts.FALSE_POSITIVE_COLOR,
        opacity: 0.75,
    },
    [diseaseConsts.DISEASED_TEST_NEG]: {
        stroke: diseaseConsts.FALSE_NEGATIVE_COLOR,
        opacity: 0.8,
        dashedOutline: {
            color: diseaseConsts.FALSE_NEGATIVE_OUTLINE,
            dasharray: "6 4",
        },
    },
    [diseaseConsts.HEALTHY_TEST_NEG]: {
        stroke: diseaseConsts.TRUE_NEGATIVE_COLOR,
        opacity: 0.7,
    },
};

/**
 * @param {string} linkId
 * @returns {{ stroke: string, opacity: number, dashedOutline?: { color: string, dasharray: string } }}
 */
export function flowStyleFor(linkId) {
    return FLOW_STYLES[linkId];
}

/** Legend row order matching the design mock. */
export const LEGEND_ENTRIES = [
    {
        id: diseaseConsts.DISEASED_TEST_POS,
        label: "True positive",
        describe: "has the disease, tests positive",
        alert: false,
        countKey: "testPositiveAndDiseased",
    },
    {
        id: diseaseConsts.DISEASED_TEST_NEG,
        label: "False negative",
        describe: "has the disease, tests negative (missed!)",
        alert: true,
        countKey: "testNegButDiseased",
    },
    {
        id: diseaseConsts.HEALTHY_TEST_POS,
        label: "False positive",
        describe: "healthy, tests positive",
        alert: false,
        countKey: "testPositiveButHealthy",
    },
    {
        id: diseaseConsts.HEALTHY_TEST_NEG,
        label: "True negative",
        describe: "healthy, tests negative",
        alert: false,
        countKey: "testNegAndHealthy",
    },
];
