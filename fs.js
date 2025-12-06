const fs=require('fs');

console.log('starting file operations...');

fs.writeFile('example.txt','This is an example text file.',(err)=>{
    if(err) throw err;
    console.log('File created successfully.');
});

console.log('File operation initiated after reading file...');

fs.readFile('example.txt','utf8',(err,data)=>{
    // if(err) throw err;
    console.log('File content:',err,data);
});

fs.appendFile('example.txt','\nAppended text.',(err)=>{
    if(err) throw err;
    console.log('File appended successfully.');
});

fs.rename('example.txt','renamed_example.txt',(err)=>{
    if(err) throw err;
    console.log('File renamed successfully.');
});

fs.unlink('renamed_example.txt',(err)=>{
    if(err) throw err;
    console.log('File deleted successfully.');
});
