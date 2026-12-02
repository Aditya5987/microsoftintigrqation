

export const handler = async (event) => {
    console.log("Lambda Handler Started");

    console.log("Received Event:", event);

    const action = event.action;
    const userId = event.userId;
    const provider = event.provider;

    console.log("Action:", action);
    console.log("User ID:", userId);
    console.log("Provider:", provider);

    return {
        statusCode: 200,
        body: JSON.stringify({
            message: "Lambda executed successfully",
            action: action,
            userId: userId,
            provider: provider
        })
    };
};
