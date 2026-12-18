# The Landlord • Alpha Persian

The boss of the Overgrown Suburbs is Onyx’s neighbour. His automatic feeder sits on the disputed side of the fence. Onyx calls it an occupation. The Landlord calls it lunch.

Opening exchange

**The Landlord**  “Oh, Onyx. Still calling it an empire? Your mum put your name on the bowl in felt tip.”

**Onyx**  “That woman is my staff. And you’re on my fucking lawn.”

**The Landlord**  “Our lawn. I had the fence moved on Tuesday.”

## Rendering

Landlord.png is a dedicated enemy sheet. Select it for species landlord before the modular animal fallback. Six 64 × 64 cells per row facing right. Anchor the feet at (32,56) and mirror around that point for left. Render at one map tile wide. Skip the previous 1.5× boss multiplier since the size difference is drawn in. Keep each row’s six durations in Landlord.json. Play Swat and Belly Flop on the existing attack and special triggers. Align the impact with frame four of Swat and frame five of Belly Flop, counting from one. The special already contains a small hop. Hold the final Faint frame.

Portrait.png is separate concept artwork. Alpha.gif compares the sprite with the original project tabby at native relative scale. To regenerate the sheet and preview, run python boss.py with Pillow installed in this folder. No game files or combat stats have been changed.
