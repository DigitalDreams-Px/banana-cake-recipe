import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `One-Pound Banana Cake

Heat oven to 175°C (350°F). Butter and flour a 23 cm loaf tin.

Cream 1 lb (454 g) soft butter with 1 lb (454 g) sugar until pale and fluffy, about 4 minutes. Beat in 1 lb (454 g) eggs, about 9, one at a time. Mash 1 lb (454 g) very ripe bananas, about 4 with skins nearly black, and stir in with 1 tsp vanilla. Fold in 1 lb (454 g) self-raising flour and 1 tsp bicarbonate of soda until just combined; a few streaks are fine.

Pour into the tin and bake 55-65 minutes, until golden, a skewer comes out clean and the top springs back. Cool in the tin 10 minutes, then turn out onto a rack.

Variations: fold in 100 g dark chocolate chips before baking; or swap half the sugar for brown sugar and add a pinch of cinnamon.

Tips: use bananas so ripe they smell sweet, green ones give no flavour. Stop mixing once the flour disappears; overmixing makes a dry, tough crumb. If the top browns early, tent it loosely with foil and keep baking until the centre sets.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
