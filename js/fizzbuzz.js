
let playAgain = true;
while (playAgain) {
    // ვეკითხებით მომხმარებელს ზედა ზღვარს
    let answer = prompt('რამდენამდე ვითამაშოთ? (1–100)');

    // ციკლი
    while (
        answer !== null &&
        (answer.trim() === '' ||
            Number.isNaN(Number(answer)) ||
            Number(answer) < 1 ||
            Number(answer) > 100)
        ) {
        answer = prompt('ჩაწერე რიცხვი 1-დან 100-მდე:');
    }

    //ვამოწმებთ, გააუქმა თუ არა თამაში
    if (answer === null) {
        console.log('თამაში გაუქმდა');
        alert('თამაში გაუქმდა');
        playAgain = false
    } else {
        // პასუხი უკვე ვალიდურია
        let number = Number(answer);
        let fizzCount = 0;
        let buzzCount = 0;
        let fizzBuzzCount = 0;
        let skipped = 0;
        let line = '';
        // 4. ციკლი 1-დან ზედა ზღვრამდე
        for (let i = 1; i <= number; i++) {
            if (i % 7 === 0) {
                skipped++;
                continue;
            }

            let current = '';
            if (i % 3 === 0 && i % 5 === 0) {
                console.log('FizzBuzz');
                fizzBuzzCount++;
            } else if (i % 3 === 0) {
                console.log('Fizz');
                fizzCount++;
            } else if (i % 5 === 0) {
                console.log('Buzz');
                buzzCount++;
            } else {
                console.log(i);
            }
        }

        // 5. შეჯამება
        console.log(line)
        console.log(`Fizz: ${fizzCount}, Buzz: ${buzzCount}, FizzBuzz: ${fizzBuzzCount}`);
        console.log(`გამოტოვებულია (7-ის ჯერადი): ${skipped}`);

        let totalWords = fizzCount + buzzCount + fizzBuzzCount;
        alert(`თამაში დასრულდა: ${number} რიცხვი, ${totalWords} სიტყვა`);
        playAgain = confirm('კიდევ ვითამაშოთ?');
    }
}