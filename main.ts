namespace SpriteKind {
    export const Darkenss = SpriteKind.create()
    export const Jumpscare = SpriteKind.create()
    export const item = SpriteKind.create()
    export const sign = SpriteKind.create()
    export const Skute = SpriteKind.create()
}
scene.onOverlapTile(SpriteKind.Player, assets.tile`Buttonred2`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`Room3-4`)
    Player1.sayText("To the door!!", 2000, false)
})
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    controller.moveSprite(Player1)
    animation.runImageAnimation(
    Player1,
    assets.animation`PlayerwalkUP`,
    200,
    true
    )
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    controller.moveSprite(Player1, 200, 200)
    info.startCountdown(0.5)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Conbladehas) {
        animation.runImageAnimation(
        Player1,
        assets.animation`PlayerSword`,
        100,
        false
        )
        projectile = sprites.createProjectileFromSprite(assets.image`bladeswoosh`, Player1, 50, 50)
        pause(500)
        sprites.destroy(projectile)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.item, function () {
    sprites.destroy(conblade)
    Conbladehas = true
    game.splash("Gained: Connect Blade!", "Strike down foes.")
})
controller.down.onEvent(ControllerButtonEvent.Released, function () {
    animation.runImageAnimation(
    Player1,
    assets.animation`PlayeridleDN`,
    600,
    true
    )
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`RdoorRopen0`, function () {
    tiles.setCurrentTilemap(tilemap`TBroom`)
    tiles.placeOnTile(Player1, tiles.getTileLocation(1, 4))
    TBidle = sprites.create(assets.image`TB`, SpriteKind.Skute)
    animation.runImageAnimation(
    TBidle,
    assets.animation`TBidleL`,
    600,
    true
    )
    tiles.placeOnRandomTile(TBidle, assets.tile`SkutileTR0`)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    controller.moveSprite(Player1)
    animation.runImageAnimation(
    Player1,
    assets.animation`PlayerwalkL`,
    200,
    true
    )
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Buttonred1`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`Room3-3`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Black`, function (sprite, location) {
    game.splash("I'm back to slay it...", "To slay Chong...")
    tiles.setCurrentTilemap(tilemap`Room2`)
    scene.cameraShake(4, 500)
    Player1.setPosition(26, 21)
    Player1.sayText("Find a light", 2000, false)
    Dark = sprites.create(assets.image`Dark`, SpriteKind.Darkenss)
    Dark.setScale(7, ScaleAnchor.Middle)
    Dark.follow(Player1, 999)
})
controller.right.onEvent(ControllerButtonEvent.Released, function () {
    animation.runImageAnimation(
    Player1,
    assets.animation`PlayeridleR`,
    600,
    true
    )
})
controller.left.onEvent(ControllerButtonEvent.Released, function () {
    animation.runImageAnimation(
    Player1,
    assets.animation`PlayeridleL`,
    600,
    true
    )
})
info.onCountdownEnd(function () {
    controller.moveSprite(Player1, 100, 100)
})
// Level 3
scene.onOverlapTile(SpriteKind.Player, assets.tile`DoorUPopen1`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`Room0`)
    scene.cameraShake(4, 500)
    Player1.setPosition(4, 106)
    Player1.sayText("RUN!!", 1000, false)
    Dark = sprites.create(assets.image`Dark`, SpriteKind.Darkenss)
    Dark.setScale(7, ScaleAnchor.Middle)
    Dark.follow(Player1, 999)
    Chong1 = sprites.create(assets.image`chongtemp`, SpriteKind.Enemy)
    Chong1.setPosition(86, 46)
    Chong1.follow(Player1, 50)
    animation.runImageAnimation(
    Chong1,
    assets.animation`Chong1walk`,
    500,
    true
    )
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Connect heart`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nobladeroom`)
    info.setLife(3)
    game.splash("Gained: Connect Soul.", "got 3 hearts!")
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    controller.moveSprite(Player1)
    animation.runImageAnimation(
    Player1,
    assets.animation`Playerwalk`,
    200,
    true
    )
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Buttonred`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`Room3-1`)
})
controller.up.onEvent(ControllerButtonEvent.Released, function () {
    animation.runImageAnimation(
    Player1,
    assets.animation`PlayeridleUP`,
    600,
    true
    )
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`DoorUPopen0range1`, function (sprite, location) {
    sprites.destroy(Chong1)
    sprites.destroy(Dark)
    tiles.setCurrentTilemap(tilemap`Connectbladeroom`)
    tiles.placeOnTile(Player1, tiles.getTileLocation(8, 29))
    scene.cameraShake(6, 500)
    conblade = sprites.create(assets.image`connectbladesprite`, SpriteKind.item)
    tiles.placeOnTile(conblade, tiles.getTileLocation(8, 1))
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Light switch`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`Room2dooropen`)
    sprites.destroy(Dark)
    tiles.setWallAt(tiles.getTileLocation(14, 0), false)
    tiles.setWallAt(tiles.getTileLocation(14, 1), false)
    tiles.setWallAt(tiles.getTileLocation(15, 1), false)
    tiles.setWallAt(tiles.getTileLocation(15, 0), false)
    game.setDialogTextColor(8)
    game.showLongText("The door should be open...", DialogLayout.Bottom)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    controller.moveSprite(Player1)
    animation.runImageAnimation(
    Player1,
    assets.animation`PlayerwalkDN`,
    200,
    true
    )
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Buttonred0`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`Room3-2`)
})
info.onLifeZero(function () {
    game.gameOver(false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Skute, function () {
    game.setDialogTextColor(7)
    game.showLongText("Be my friend!", DialogLayout.Bottom)
    story.showPlayerChoices("Yes", "No")
    if (story.checkLastAnswer("Yes")) {
        sprites.destroy(TBidle)
        TBfollow = sprites.create(assets.image`TB`, SpriteKind.Skute)
        TBfollow.sayText("Let's go!", 2000, false)
        TBfollow.follow(Player1)
        animation.runImageAnimation(
        TBfollow,
        assets.animation`TBidleR`,
        600,
        true
        )
        tiles.setCurrentTilemap(tilemap`TBroomopen`)
    } else if (story.checkLastAnswer("No")) {
        sprites.destroy(TBidle)
    }
})
controller.B.onEvent(ControllerButtonEvent.Released, function () {
    controller.moveSprite(Player1, 200, 200)
    if (true) {
        controller.moveSprite(Player1, 100, 100)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Dashsign`, function () {
    game.setDialogTextColor(14)
    game.showLongText("\"Hold down B to dash!\"", DialogLayout.Bottom)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(Player1)
    sprites.destroy(Dark)
    sprites.destroy(Chong1)
    tiles.setCurrentTilemap(tilemap`level3`)
    Chong1jump = sprites.create(assets.image`chong1jumpscare`, SpriteKind.Jumpscare)
    Chong1jump.changeScale(2, ScaleAnchor.Middle)
    scene.cameraShake(6, 5000)
    music.play(music.stringPlayable("C D C D C D C D ", 500), music.PlaybackMode.UntilDone)
})
let Chong1jump: Sprite = null
let TBfollow: Sprite = null
let Chong1: Sprite = null
let Dark: Sprite = null
let TBidle: Sprite = null
let conblade: Sprite = null
let projectile: Sprite = null
let Conbladehas = false
let Player1: Sprite = null
Player1 = sprites.create(assets.image`Playertest`, SpriteKind.Player)
scene.cameraShake(4, 500)
game.splash("20 years...", "I'm back after 20 years...")
Player1.setPosition(76, 108)
scene.cameraFollowSprite(Player1)
tiles.setCurrentTilemap(tilemap`schoolout`)
