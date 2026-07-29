const DISEASED_COLOR = "#d32f2f";
const HEALTHY_COLOR = "#388e3c";
const POSITIVE_COLOR = "#1976d2";
const TEST_NEG_COLOR = "#9e9e9e";
const TRUE_POSITIVE_COLOR = "#1976d2";
const FALSE_POSITIVE_COLOR = "#90caf9";
const TRUE_NEGATIVE_COLOR = "#bdbdbd";
const FALSE_NEGATIVE_COLOR = "#757575";
const FALSE_NEGATIVE_OUTLINE = "#d32f2f";
const DISEASED_TEST_POS_COLOR = "#5c6bc0";
const HEALTHY_TEST_POS_COLOR = "#90caf9";
const WHOLE_POPULATION_COLOR = "#a5d6a7";

const DISEASED = "diseased";
const HEALTHY = "healthy";
const TEST_POS = "test-positive";
const TEST_NEG = "test-negative";
const WHOLE_POPULATION = "whole-population";

const DISEASED_TEST_POS = DISEASED + "--" + TEST_POS;
const HEALTHY_TEST_POS = HEALTHY + "--" + TEST_POS;
const DISEASED_TEST_NEG = DISEASED + "--" + TEST_NEG;
const HEALTHY_TEST_NEG = HEALTHY + "--" + TEST_NEG;

export default {
    DISEASED, HEALTHY,
    TEST_POS, TEST_NEG, WHOLE_POPULATION,
    DISEASED_TEST_POS, HEALTHY_TEST_POS, DISEASED_TEST_NEG, HEALTHY_TEST_NEG,
    NODES: [
        { "node": 0, "id": DISEASED, "name": "Diseased" },
        { "node": 1, "id": HEALTHY, "name": "Healthy" },
        { "node": 2, "id": TEST_POS, "name": "Test positive" },
        { "node": 3, "id": TEST_NEG, "name": "Test negative" },
    ],
    POSITIVE_COLOR,
    HEALTHY_COLOR,
    DISEASED_COLOR,
    TEST_NEG_COLOR,
    TRUE_POSITIVE_COLOR,
    FALSE_POSITIVE_COLOR,
    TRUE_NEGATIVE_COLOR,
    FALSE_NEGATIVE_COLOR,
    FALSE_NEGATIVE_OUTLINE,
    DISEASED_TEST_POS_COLOR,
    HEALTHY_TEST_POS_COLOR,
    WHOLE_POPULATION_COLOR,

    format,
}

function format(value, decimals) {
    return value.toLocaleString(undefined, { maximumFractionDigits: decimals });
}
