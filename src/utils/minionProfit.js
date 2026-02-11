// const minionData = require("../data/minions.json");

function hasReducedInterval(name) {
  return [
    // "Pumpkin Minion",
    // "Melon Minion",
    "Fishing Minion",
    "Cocoa Bean Minion",
  ].includes(name);
}

function diamondSpreadingProfit(materialMultiplier, totalActions) {
  const EVENT_CHANCE = 0.1;
  const NPC_PRICE = 8;

  const attempts = materialMultiplier * totalActions;

  // treating it as a bernoulli problem
  const expected = attempts * EVENT_CHANCE;
  const variance = expected * (1 - EVENT_CHANCE);
  const stdDeviation = Math.sqrt(variance);

  const bounds = {
    lower: expected - 2 * stdDeviation,
    upper: expected + 2 * stdDeviation,
  };

  return {
    lowerProfit: bounds.lower * NPC_PRICE,
    upperProfit: bounds.upper * NPC_PRICE,
  };
}

export function minionNpcProfit(time, minion) {
  if (minion.name === "Inferno Minion")
    return {
      name: "Inferno Minion",
      tier: 0,
      profit: { average: 0, lower: 0, upper: 0 },
    };

  const results = [];

  minion.tier_speeds.forEach((tierSpeed, index) => {
    const tier = index + 1;
    const actionInterval = hasReducedInterval(minion.name)
      ? tierSpeed / 1.25
      : (tierSpeed * 2) / 1.25;
    const totalActions = Math.floor(time / actionInterval);

    const perAction = (resource) => {
      const itemsPerAction =
        (resource.amount_range.reduce((acc, curr) => acc + curr, 0) / 2) *
        resource.chance;
      const profitPerAction = itemsPerAction * resource.npc_price;
      return { items: itemsPerAction, profit: profitPerAction };
    };

    let itemsPerAction = 0;
    let baseProfit = 0;

    for (const resource of minion.resources) {
      const { items, profit } = perAction(resource);
      baseProfit += profit * totalActions;
      itemsPerAction += items;
    }

    let lower = baseProfit;
    let upper = baseProfit;

    if (minion.name === "Pumpkin Minion" && tier === 11) {
      console.log(`actionInterval: ${actionInterval}`);
      console.log(`baseProfit: ${baseProfit}`);
    }

    if (minion.diamond_spreading) {
      const { lowerProfit, upperProfit } = diamondSpreadingProfit(
        itemsPerAction,
        totalActions,
      );

      lower += lowerProfit;
      upper += upperProfit;
    }

    const average = (lower + upper) / 2;

    results.push({
      name: minion.name,
      tier,
      profit: {
        lower,
        upper,
        average,
      },
    });
  });

  return results;
}
