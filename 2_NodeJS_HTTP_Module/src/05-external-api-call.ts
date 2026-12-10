const API_URL = "https://jsonplaceholder.typicode.com/users/1";

type PlaceholderUser = { // this is the data format we're 
  // receiving from our API.
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
} // if we don't know the format data for this one, we can use
// unknown format.

type PublicUser = { // this is our data format.
  id: number;
  name: string;
  email: string;
  company: string;
}

function tranfromUser(rawData: PlaceholderUser): PublicUser { // this is for transforming
  // User data from our API to our specific User format we need.
  return {
    id: rawData.id,
    name: rawData.name,
    email: rawData.email,
    company: rawData.company.name,
  }
} // So based on our application requirement, we're changing
// the raw data format to our own specific data format.

async function fetchExternalUser(): Promise<void> {
  // AbortController allows us to cancel and improgress
  // fetch request.
  const controller = new AbortController();
  // If we directly wanted to use fetch, what would've happened?
  // fetch doesn't automatically fail.
  // suppose it's been 10 seconds from when we've started
  // fetching some data. and we have received nothing.
  // so we may need to cancel the fetch request. but using
  // fetch directly doesn't help us in doing this.
  // the solution is to use AbortController.
  // it's a game changer for handling states in which
  // our external API is slow.

  const timer = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(API_URL, {
      method: "GET",
      signal: controller.signal, // connects this particular request to out AbortController.
    });

    if (!response.ok) {
      console.error(`upstream api failed with http ${response.status}`); // what is response.status? How are we gonna have it when the response is failed to be fetched?
    }

    const rawData = (await response.json()) as PlaceholderUser; // why are we using () for await response.json()?

    const user = tranfromUser(rawData);

    console.log(user);

  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      console.log("request failed because upstream api took so long");

      return;
    }

    const message = error instanceof Error ? error.message : "unknown error";

    console.error("External API failed:", message);
  } finally {
    clearTimeout(timer); // so try, catch and finally share the same scope. because we have access to the timer variable from the try section, right?
  }
}

fetchExternalUser();