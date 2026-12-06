var common = "#fcf8c3";
var rare = "#aa55d1";
var lucky = "#ff004c";
const drawButton = document.getElementById("draw-button");
const drawResult = document.getElementById("draw-result");
const rewardList = [
    { id: 1, text: "Play a fiddle", weight: 50 },
    { id: 2, text: "Rub a moment", weight: 25 },
    { id: 3, text: "Boil a man's head", weight: 15 },
    { id: 4, text: "Travel backward in time", weight: 5 },
    { id: 5, text: "Beat a walmart boss", weight: 5 }
];

// Adds the weight of each reward to get the total weight for the draw
const totalWeight = rewardList.reduce((total, reward) => {
    if (!Number.isFinite(reward.weight) || reward.weight < 0) {
        throw new Error(`Invalid weight for reward ${reward.id}`);
    }

    return total + reward.weight;
}, 0);

// Sanity check for total weight
if (!Number.isFinite(totalWeight) || totalWeight <= 0) {
    throw new Error("Reward weights must add up to a positive finite number.");
}

// Generates the reward and find's the verity of the reward based on its weight
function drawReward() {
    let roll = Math.random() * totalWeight;
    let verity = common; 
    for (const reward of rewardList) {
        if (roll < reward.weight) {
            if (reward.weight > totalWeight*0.4) {
                verity = common;
            } else if (reward.weight > totalWeight*0.1) {
                verity = rare;
            } else { verity = lucky; }
            drawResult.textContent = reward.text;
            drawResult.style.backgroundColor = verity;
            return;
        }
        roll -= reward.weight;
    }
    throw new Error("Unable to select a reward.");
}

// Onclick listener
drawButton.addEventListener("click", drawReward);
