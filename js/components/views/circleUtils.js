export default {
    findCircleSeparation,
    circleIntersection,
}

/**
 * Given circle A with radiusA, and circle B with radiusB, and a desired amount of overlap,
 * find the distance between the center of A and B.
 *
 * Circle A is at the origin. Circle B starts radA + radB to the right where intersection = 0.
 * When they are both at the origin, the overlap is min(areaA, areaB)
 * Move them closer until the amount of overlap is equal to the desired overlap.
 *
 * @param circleInfo radiusA, radiusB, overlap
 * @return the center distance between circles A and B.
 */
function findCircleSeparation(circleInfo) {

    const radA = circleInfo.radiusA;
    const radB = circleInfo.radiusB;
    const radAsq = radA * radA;
    const radBsq = radB * radB;
    const maxDistance = radA + radB;
    const maxOverlap = Math.PI * Math.min(radAsq, radBsq);

    // Area of intersection when the two circles are x apart.
    const y = function (x) {
        if (x === 0) {
            return maxOverlap;
        }
        const cosCBD = (radBsq + x * x - radAsq) / (2.0 * radB * x);
        const cosCAD = (radAsq + x * x - radBsq) / (2.0 * radA * x);
        if (Math.abs(cosCBD) > 1 || Math.abs(cosCAD) > 1) {
            // Contained (full overlap) when close; otherwise no intersection
            return x <= Math.abs(radA - radB) ? maxOverlap : 0;
        }
        const angleCBD = 2.0 * Math.acos(cosCBD);
        const angleCAD = 2.0 * Math.acos(cosCAD);
        return 0.5 * (angleCBD * radBsq - radBsq * Math.sin(angleCBD)
            + angleCAD * radAsq - radAsq * Math.sin(angleCAD));
    };

    return findXForY(circleInfo.overlap, y, maxDistance, maxOverlap);
}

/**
 * @param overlap the overlapping area value we want to find x for.
 * @param y the function of x that will yield the support value.
 * @param maxDistance the maximum distance the two circles can be apart before they no longer overlap.
 * @param maxOverlap the maximum amount of overlap possible. The min of the two circle areas.
 * @return the x value for the given y(x)
 */
function findXForY(overlap, y, maxDistance, maxOverlap) {

    if (overlap === maxOverlap) {
        return 0;
    }
    let lower = 0;
    let upper = maxDistance;
    let currentGuess = maxDistance / 2.0;
    let currentY = y(currentGuess);
    if (isNaN(currentY)) {
        throw "y is NaN for " + currentGuess;
    }
    const EPS = 0.05;
    const MAX_ITERATIONS = 100;
    let ct = 0;

    while (Math.abs(overlap - currentY) > EPS && ct++ < MAX_ITERATIONS) {
        if (currentY > overlap) {
            currentGuess = (upper + currentGuess) / 2;
        } else {
            currentGuess = (lower + currentGuess) / 2;
        }
        currentY = y(currentGuess);
        if (currentY > overlap) {
            lower = currentGuess;
        } else {
            upper = currentGuess;
        }
    }

    if (ct >= MAX_ITERATIONS) {
        throw "It was not possible to find the separation for overlap = " + overlap + " when maxOverlap is "
            + maxOverlap + " and maxDistance is " + maxDistance + ". Current range = [" + lower + ", " + upper + "]";
    }
    return currentGuess;
}

/**
 * @return the points that define the intersection region of two circles.
 */
function circleIntersection(x0, y0, r0, x1, y1, r1) {
    let a, dx, dy, distance, h, rx, ry;
    let x2, y2;

    dx = x1 - x0;
    dy = y1 - y0;
    distance = Math.sqrt((dy * dy) + (dx * dx));

    if (distance > (r0 + r1)) {
        throw "No solution. circles do not intersect";
    }
    if (distance < Math.abs(r0 - r1)) {
        return [x1, x1, y1, y1];
    }

    a = ((r0 * r0) - (r1 * r1) + (distance * distance)) / (2.0 * distance);

    x2 = x0 + (dx * a / distance);
    y2 = y0 + (dy * a / distance);

    h = Math.sqrt((r0 * r0) - (a * a));

    rx = -dy * (h / distance);
    ry = dx * (h / distance);

    const xi = x2 + rx;
    const xi_prime = x2 - rx;
    const yi = y2 + ry;
    const yi_prime = y2 - ry;

    return [xi, xi_prime, yi, yi_prime];
}
