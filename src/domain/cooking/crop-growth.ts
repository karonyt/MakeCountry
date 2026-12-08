import { ItemStack, system } from "@minecraft/server";

system.beforeEvents.startup.subscribe((ev) => {
    const { blockComponentRegistry } = ev;

    // 茶の木: 新芽が伸びきった株を使うと新芽を摘む。株は残り、また伸びる（2026-11-24）
    blockComponentRegistry.registerCustomComponent("mc:tea_bush", {
        onPlayerInteract(ev) {
            const { block, player } = ev;
            if (!player || !block.isValid) return;
            // @ts-ignore Custom block states are not included in the Script API type map.
            if (block.permutation.getState('mc:growth_stage') !== 3) return;
            // @ts-ignore Custom block states are not included in the Script API type map.
            block.setPermutation(block.permutation.withState('mc:growth_stage', 1));
            const { x, y, z } = block.location;
            block.dimension.spawnItem(new ItemStack('mc:tea_shoot', RandomInt(2, 4)), { x: x + 0.5, y: y + 1.1, z: z + 0.5 });
            block.dimension.playSound('block.sweet_berry_bush.pick', block.location);
        },
    });

    blockComponentRegistry.registerCustomComponent("mc:grow", {
        onRandomTick(ev) {
            if (!ev.block.isValid) return;
            try {
            // @ts-ignore TS(2345): Argument of type '"mc:growth_stage"' is not assign... Remove this comment to see the full error message
            const growth_stage = ev.block.permutation.getState('mc:growth_stage');
            // @ts-ignore TS(2532): Object is possibly 'undefined'.
            if (growth_stage < 3) {
                const randomNum = RandomInt(1, 25);
                if (randomNum != 2) return;
                // @ts-ignore TS(2345): Argument of type '"mc:growth_stage"' is not assign... Remove this comment to see the full error message
                const new_permutation = ev.block.permutation.withState('mc:growth_stage', growth_stage + 1);
                ev.block.setPermutation(new_permutation);
            }
            } catch (error) {
                // Chunks may unload after the validity check. Other failures
                // remain visible instead of hiding a genuine component bug.
                if (error instanceof Error && error.name === "LocationInUnloadedChunkError") return;
                throw error;
            }
        },
    });
});


function RandomInt(min: any, max: any) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};
