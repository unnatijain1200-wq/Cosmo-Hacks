
let cosmoGame = null;

function createCosmoGame() {
    if (cosmoGame) {
        cosmoGame.scale.refresh();
        return;
    }

    class CampusScene extends Phaser.Scene {
        constructor() {
            super("CampusScene");
        }

        create() {
            const width = 1100;
            const height = 620;

            // Campus ground
            this.add.rectangle(550, 310, width, height, 0x83ad72);

            // Paths
            this.add.rectangle(550, 310, 180, 620, 0xd9c9a7);
            this.add.rectangle(550, 310, 1100, 100, 0xd9c9a7);

            // Decorative grass
            for (let i = 0; i < 100; i++) {
                const x = Phaser.Math.Between(20, 1080);
                const y = Phaser.Math.Between(20, 600);

                this.add.rectangle(
                    x, y, 5, 5, 0x729b62
                );
            }

            // Create buildings
            this.buildings = [];

            this.createBuilding(
                200, 140, "MECHANICS LAB",
                "mechanics", 0x527b9e
            );

            this.createBuilding(
                550, 140, "BIOLOGY LAB",
                "biology", 0x63966c
            );

            this.createBuilding(
                900, 140, "MECHANICAL BIOLOGY",
                "mechanicalBiology", 0x987b9e
            );

            // University entrance
            this.add.rectangle(
                550, 530, 300, 65, 0x172b38
            );

            this.add.text(
                550, 530, "COSMO UNIVERSITY",
                {
                    fontSize: "22px",
                    color: "#ffffff",
                    fontStyle: "bold"
                }
            ).setOrigin(0.5);

            // Student character
            this.player = this.add.rectangle(
                550, 420, 24, 32, 0x244e80
            );

            this.physics.add.existing(this.player);

            this.player.body.setCollideWorldBounds(true);
            this.player.body.setSize(24, 32);

            // Building collisions
            this.buildings.forEach(building => {
                this.physics.add.existing(building.sprite, true);

                this.physics.add.collider(
                    this.player,
                    building.sprite
                );
            });

            // Keyboard controls
            this.keys = this.input.keyboard.addKeys(
                "W,A,S,D,UP,DOWN,LEFT,RIGHT,E,ESC"
            );

            // Interaction message
            this.prompt = this.add.text(
                550, 570, "",
                {
                    fontSize: "18px",
                    color: "#ffffff",
                    backgroundColor: "#172b38",
                    padding: { x: 12, y: 8 }
                }
            ).setOrigin(0.5);

            this.physics.world.setBounds(
                0, 0, width, height
            );
        }

        createBuilding(x, y, label, subject, color) {
            const building = this.add.rectangle(
                x, y, 190, 115, color
            );

            building.setStrokeStyle(5, 0x172b38);

            this.add.rectangle(
                x, y + 43, 45, 29, 0xdbc49c
            );

            this.add.text(
                x, y - 15, label,
                {
                    fontSize: "15px",
                    color: "#ffffff",
                    fontStyle: "bold",
                    align: "center",
                    wordWrap: { width: 170 }
                }
            ).setOrigin(0.5);

            this.buildings.push({
                sprite: building,
                subject: subject,
                label: label,
                doorX: x,
                doorY: y + 85
            });
        }

        update() {
            const speed = 180;
            const body = this.player.body;

            body.setVelocity(0);

            if (this.keys.A.isDown || this.keys.LEFT.isDown) {
                body.setVelocityX(-speed);
            } else if (this.keys.D.isDown || this.keys.RIGHT.isDown) {
                body.setVelocityX(speed);
            }

            if (this.keys.W.isDown || this.keys.UP.isDown) {
                body.setVelocityY(-speed);
            } else if (this.keys.S.isDown || this.keys.DOWN.isDown) {
                body.setVelocityY(speed);
            }

            body.velocity.normalize().scale(speed);

            // Find the nearest laboratory
            let nearest = null;
            let nearestDistance = 100;

            this.buildings.forEach(building => {
                const distance = Phaser.Math.Distance.Between(
                    this.player.x,
                    this.player.y,
                    building.doorX,
                    building.doorY
                );

                if (distance < nearestDistance) {
                    nearest = building;
                    nearestDistance = distance;
                }
            });

            if (nearest) {
                this.prompt.setText(
                    "Press E to enter " + nearest.label
                );

                if (Phaser.Input.Keyboard.JustDown(this.keys.E)) {
                    window.chooseSubject(nearest.subject);
                }
            } else {
                this.prompt.setText(
                    "Explore the campus and find your laboratory"
                );
            }

            if (Phaser.Input.Keyboard.JustDown(this.keys.ESC)) {
                window.showRoom("library");
            }
        }
    }

    const config = {
        type: Phaser.AUTO,
        parent: "game-container",
        width: 1100,
        height: 620,
        backgroundColor: "#83ad72",
        pixelArt: true,
        physics: {
            default: "arcade",
            arcade: {
                debug: false
            }
        },
        scale: {
            mode: Phaser.Scale.FIT,
            autoCenter: Phaser.Scale.CENTER_BOTH
        },
        scene: CampusScene
    };

    cosmoGame = new Phaser.Game(config);
    window.cosmoGame = cosmoGame;
}

window.enterCampus = function () {
    window.showRoom("campusGame");

    if (!cosmoGame) {
        createCosmoGame();
    } else {
        cosmoGame.scale.refresh();
    }
};

// ==========================================
// COSMO UNIVERSITY - MECHANICS LAB INTERIOR
// ==========================================

let mechanicsGame = null;

window.enterMechanicsRoom = function () {

    const container = document.getElementById(
        "mechanics-game-container"
    );

    if (!container) {
        console.error("Mechanics game container not found.");
        return;
    }

    if (mechanicsGame) {
        mechanicsGame.scale.refresh();
        return;
    }

    class MechanicsLabScene extends Phaser.Scene {

        constructor() {
            super("MechanicsLabScene");
        }

        create() {

            const W = 1100;
            const H = 580;

            // FLOOR
            this.add.rectangle(
                W / 2, H / 2, W, H, 0xc8b995
            );

            // Floor tile pattern
            for (let x = 20; x < W; x += 50) {
                for (let y = 20; y < H; y += 50) {
                    this.add.rectangle(
                        x, y, 2, 2, 0xb3a47f
                    );
                }
            }

            // WALLS
            this.add.rectangle(
                W / 2, 12, W, 24, 0x344d5b
            );

            this.add.rectangle(
                W / 2, H - 12, W, 24, 0x344d5b
            );

            this.add.rectangle(
                12, H / 2, 24, H, 0x344d5b
            );

            this.add.rectangle(
                W - 12, H / 2, 24, H, 0x344d5b
            );

            // LAB TITLE
            this.add.text(
                W / 2, 38, "MECHANICS LABORATORY",
                {
                    fontSize: "24px",
                    color: "#ffffff",
                    fontStyle: "bold",
                    backgroundColor: "#263e4b",
                    padding: { x: 16, y: 8 }
                }
            ).setOrigin(0.5);

            // WORKBENCH
            this.drawWorkbench(180, 175);

            // MACHINE
            this.drawMachine(550, 180);

            // TOOL TABLE
            this.drawToolTable(900, 175);

            // LOWER WORKBENCH
            this.drawWorkbench(250, 420);

            // STORAGE CABINET
            this.add.rectangle(
                850, 420, 160, 80, 0x805b3d
            ).setStrokeStyle(5, 0x493322);

            this.add.text(
                850, 420, "TOOL STORAGE",
                {
                    fontSize: "15px",
                    color: "#ffffff",
                    fontStyle: "bold"
                }
            ).setOrigin(0.5);

            // STUDENT CHARACTER
            this.player = this.add.container(550, 480);

            const legs = this.add.rectangle(
                0, 13, 17, 13, 0x263e80
            );

            const body = this.add.rectangle(
                0, -2, 25, 22, 0x3977b8
            );

            const head = this.add.rectangle(
                0, -22, 19, 17, 0xf0bc91
            );

            const hair = this.add.rectangle(
                0, -31, 20, 7, 0x493024
            );

            this.player.add([
                legs, body, head, hair
            ]);

            this.physics.add.existing(this.player);

            this.player.body.setSize(24, 48);
            this.player.body.setCollideWorldBounds(true);

            // EQUIPMENT INTERACTION POINT
            this.machinePoint = {
                x: 550,
                y: 250,
                name: "MECHANICAL PRESS"
            };

            // KEYBOARD
            this.keys = this.input.keyboard.addKeys(
                "W,A,S,D,UP,DOWN,LEFT,RIGHT,E"
            );

            // INTERACTION MESSAGE
            this.prompt = this.add.text(
                W / 2, H - 48, "Explore your laboratory",
                {
                    fontSize: "17px",
                    color: "#ffffff",
                    backgroundColor: "#263e4b",
                    padding: { x: 14, y: 9 }
                }
            ).setOrigin(0.5);

            // INTERACTION INFORMATION
            this.info = this.add.text(
                W / 2, H - 95, "",
                {
                    fontSize: "16px",
                    color: "#263e4b",
                    backgroundColor: "#fff4d6",
                    padding: { x: 12, y: 8 },
                    wordWrap: { width: 650 },
                    align: "center"
                }
            ).setOrigin(0.5);

            this.physics.world.setBounds(
                30, 30, W - 60, H - 60
            );
        }

        drawWorkbench(x, y) {

            this.add.rectangle(
                x, y, 190, 75, 0x795437
            ).setStrokeStyle(5, 0x493322);

            this.add.rectangle(
                x, y - 39, 190, 12, 0xb68a59
            );

            this.add.rectangle(
                x - 65, y + 52, 15, 30, 0x493322
            );

            this.add.rectangle(
                x + 65, y + 52, 15, 30, 0x493322
            );

            this.add.rectangle(
                x, y - 50, 45, 10, 0x596d78
            );
        }

        drawMachine(x, y) {

            // Machine base
            this.add.rectangle(
                x, y + 35, 140, 30, 0x425563
            ).setStrokeStyle(4, 0x263e4b);

            // Main machine
            this.add.rectangle(
                x, y - 15, 90, 85, 0x8799a1
            ).setStrokeStyle(5, 0x344d5b);

            // Gear
            this.add.circle(
                x, y - 15, 27, 0xd5a64e
            ).setStrokeStyle(5, 0x654c2c);

            this.add.circle(
                x, y - 15, 9, 0x344d5b
            );

            // Lever
            this.add.rectangle(
                x + 55, y - 55, 10, 55, 0x654c2c
            ).setAngle(25);

            this.add.text(
                x, y + 78, "MECHANICAL PRESS",
                {
                    fontSize: "14px",
                    color: "#263e4b",
                    fontStyle: "bold"
                }
            ).setOrigin(0.5);
        }

        drawToolTable(x, y) {

            this.add.rectangle(
                x, y, 175, 70, 0x795437
            ).setStrokeStyle(5, 0x493322);

            // Tools
            this.add.rectangle(
                x - 45, y - 15, 45, 8, 0xc1cbd0
            );

            this.add.rectangle(
                x + 15, y - 15, 35, 8, 0xc1cbd0
            );

            this.add.circle(
                x + 55, y + 10, 13, 0xd5a64e
            );

            this.add.text(
                x, y + 53, "TOOLS",
                {
                    fontSize: "14px",
                    color: "#ffffff",
                    fontStyle: "bold"
                }
            ).setOrigin(0.5);
        }

        update() {

            const speed = 170;
            const body = this.player.body;

            body.setVelocity(0);

            if (this.keys.A.isDown || this.keys.LEFT.isDown) {
                body.setVelocityX(-speed);
            }

            if (this.keys.D.isDown || this.keys.RIGHT.isDown) {
                body.setVelocityX(speed);
            }

            if (this.keys.W.isDown || this.keys.UP.isDown) {
                body.setVelocityY(-speed);
            }

            if (this.keys.S.isDown || this.keys.DOWN.isDown) {
                body.setVelocityY(speed);
            }

            body.velocity.normalize().scale(speed);

            // Check distance from the machine
            const distance = Phaser.Math.Distance.Between(
                this.player.x,
                this.player.y,
                this.machinePoint.x,
                this.machinePoint.y
            );

            if (distance < 95) {

                this.prompt.setText(
                    "Press E to inspect the Mechanical Press"
                );

                if (
                    Phaser.Input.Keyboard.JustDown(this.keys.E)
                ) {
                    this.info.setText(
                        "MACHINE INSPECTION: This press uses mechanical force to apply pressure. Your next challenge will involve operating this machine!"
                    );
                }

            } else {

                this.prompt.setText(
                    "Walk around the lab and explore the equipment"
                );
            }
        }
    }

    const config = {
        type: Phaser.AUTO,
        parent: "mechanics-game-container",
        width: 1100,
        height: 580,
        backgroundColor: "#c8b995",
        pixelArt: true,

        physics: {
            default: "arcade",
            arcade: {
                debug: false
            }
        },

        scale: {
            mode: Phaser.Scale.FIT,
            autoCenter: Phaser.Scale.CENTER_BOTH
        },

        scene: MechanicsLabScene
    };

    mechanicsGame = new Phaser.Game(config);
};
