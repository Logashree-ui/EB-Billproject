-- CreateTable
CREATE TABLE `Bill` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `previousUnit` DOUBLE NOT NULL,
    `currentUnit` DOUBLE NOT NULL,
    `netUnit` DOUBLE NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `total` DOUBLE NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
