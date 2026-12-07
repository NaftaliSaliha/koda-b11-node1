const fs = require("node:fs")
const path = require('node:path')

if (fs.existsSync("Music")) {
    console.error("Directory already exist")
} else {
    fs.mkdir("Music", (err) => {
        if (err) {
            console.error("Error:", err)
        } else {
            console.log("Success")
        }
    })
}

const songs = [
    { artist: "Dua Lipa", song: "Levitating" },
    { artist: "Dua Lipa", song: "Dance The Night" },
    { artist: "Dua Lipa", song: "Training Season" },
    { artist: "Dua Lipa", song: "One Kiss" },
    { artist: "Dua Lipa", song: "Houdini" },
    { artist: "Justin Bieber", song: "Sorry" },
    { artist: "Justin Bieber", song: "Stay" },
    { artist: "Justin Bieber", song: "One Time" },
    { artist: "Justin Bieber", song: "Baby" },
    { artist: "Justin Bieber", song: "That Should Be Me" },
    { artist: "Taylor Swift", song: "Cruel Summer" },
    { artist: "Taylor Swift", song: "Blank Space" },
    { artist: "Taylor Swift", song: "Love Story" },
    { artist: "Taylor Swift", song: "Lover" },
    { artist: "Taylor Swift", song: "Shake It Off" },
]

songs.forEach((element) => {
    const musicFile = element.artist.concat(" - ", element.song, ".mp3")
    const filePath = path.join("Music", musicFile)

    fs.writeFile(filePath, "", (err) => {
        if (err) {
            console.error("Error:", err);
        } else {
            console.log("Created: ".concat(musicFile))
        }
    })
})