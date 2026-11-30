export async function onRequestPost(context) {
    try {
        const input = await context.request.formData();
        const name = input.get('name');
        const email = input.get('email');
        const message = input.get('message');

        // Aquí puedes reenviar los datos a Telegram, Discord o tu API de email (ej. Resend)
        
        return new Response(JSON.stringify({ success: true, message: "Mensaje recibido" }), {
            headers: { "Content-Type": "application/json" }
        });
    } catch (err) {
        return new Response("Error al procesar", { status: 500 });
    }
}
