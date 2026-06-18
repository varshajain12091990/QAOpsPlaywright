scores = [1,13,16,4]
const scoresfilter = scores.filter(score=> score%2 == 0 ).map(score=> score*3).reduce((sum,marks)=> sum+marks,0)
console.log(scoresfilter)