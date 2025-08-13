/*Task 5*/

function resultReport(marks) {
    if (!Array.isArray(marks)) {
        return "Invalid";
    }

    let passCount = 0;
    let failCount = 0;
    let totalMarks = 0;

    for (let i = 0; i < marks.length; i++) {
        totalMarks += marks[i];
        if (marks[i] >= 40) {
            passCount++;
        } else {
            failCount++;
        }
    }

    let average = 0;
    if (marks.length > 0) {
        average = Math.round(totalMarks / marks.length);
    }

    return {
        finalScore: average,
        pass: passCount,
        fail: failCount
    };
}
