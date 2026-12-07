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

const file = [
    {
        artist: "Dua Lipa",
        songs: [
            "Levitating",
            "Dance The Night",
            "Training Season",
            "One Kiss",
            "Houdini"
        ]
    },
    {
        artist: "Justin Bieber",
        songs: [
            "Sorry",
            "Stay",
            "One Time",
            "Baby",
            "That Should Be Me"
        ]
    },
    {
        artist: "Taylor Swift",
        songs: [
            "Cruel Summer",
            "Blank Space",
            "Love Story",
            "Lover",
            "Shake It Off"
        ]
    }
]

file.forEach((element) => {
    const musicFile = element.songs.map((song) => {
        return element.artist.concat(" - ", song, ".mp3")
    })

    musicFile.forEach((song) => {
        const filePath = path.join("Music", song)

        fs.writeFile(filePath, "", (err) => {
            if (err) {
                console.error("Error:", err)
            } else {
                console.log("Created: ".concat(song))
            }
        })
    })
})