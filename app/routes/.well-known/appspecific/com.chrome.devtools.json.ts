    // app/routes/.well-known/appspecific/com.chrome.devtools.json.ts
    import { json } from "@remix-run/node";

    export async function loader() {
      // You might want to generate a unique UUID here for a real project
      const uuid = "your-generated-uuid-here"; 
      return json({
        workspace: {
          root: process.cwd(), // Or the root of your project
          uuid: uuid,
        },
      });
    }