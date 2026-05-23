let retry = 0;
do {
    console.log("execute code");
    console.log("retrying....", retry);
    retry++;
} while (retry < 3);
