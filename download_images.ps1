$images = @(
    "https://static.wixstatic.com/media/9a6176_1f91d741ce904e6a99317bbb83d341cc~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_bd4bdabd70c348e3986bc84a458aa71c~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_eccc01c781954fe9b91603030b78f6fb~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_666fa8c3be024834b32b7524d18faa69~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_81769226f6144642a82f6f2cc649cab5~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_45350d336bb8441b90f25a358a81e64b~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_2fc56bfc30b54d3fab780bf9d78f7931~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_53ca8e14c642482dadc9934d8480f828~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_f6b8e954484c4a1d9cba89ae119443e0~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_43b6cec846b548cbbf712a4745563d43~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_dae9b2a64f8e420c853bea1380e987de~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_d684d27836dd4783906ce55631537db5~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_da56042a96c343de9a55cf32aa923faf~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_7fdaef05c362438697229c7ac04d0c0b~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_c0a33a24160b44868282990d093f71d4~mv2.jpg",
    "https://static.wixstatic.com/media/9a6176_8e5e9de6c035403196484907a0e5a255~mv2.jpg"
)

$outputDir = "public\images\projects"

# Loop through each URL and download
for ($i = 0; $i -lt $images.Count; $i++) {
    $url = $images[$i]
    $filename = "project-$($i+1).jpg"
    $outputPath = Join-Path $outputDir $filename
    
    Write-Host "Downloading $url to $outputPath..."
    Invoke-WebRequest -Uri $url -OutFile $outputPath
}

Write-Host "Download complete!"
