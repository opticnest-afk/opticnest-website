"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookAppointment = exports.getAvailableSlots = void 0;
const https_1 = require("firebase-functions/v2/https");
const admin = require("firebase-admin");
const jose_1 = require("jose");
admin.initializeApp();
const db = admin.firestore();
const ALL_SLOTS = [
    '10:15', '10:45', '11:15', '11:45',
    '12:15', '12:45', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30',
    '17:00', '17:30', '18:00'
];
exports.getAvailableSlots = (0, https_1.onRequest)({ cors: true }, async (req, res) => {
    try {
        const date = req.query.date; // Format: YYYY-MM-DD
        const showroom = req.query.showroom; // Format: hsr
        if (!date || !showroom) {
            res.status(400).json({ error: "Missing 'date' or 'showroom' query parameters." });
            return;
        }
        // Query Firestore for appointments matching date and showroom
        const bookingsSnap = await db.collection("appointments")
            .where("showroom_id", "==", showroom)
            .where("appointment_date", "==", date)
            .get();
        const bookedTimes = new Set();
        bookingsSnap.forEach(doc => {
            const data = doc.data();
            if (data.appointment_time) {
                // Truncate seconds if format is HH:MM:SS
                const timeParts = data.appointment_time.split(":");
                bookedTimes.add(`${timeParts[0]}:${timeParts[1]}`);
            }
        });
        const availableSlots = ALL_SLOTS.filter(slot => !bookedTimes.has(slot));
        res.status(200).json({ slots: availableSlots });
    }
    catch (err) {
        console.error("Error in getAvailableSlots:", err);
        res.status(500).json({ error: err.message });
    }
});
exports.bookAppointment = (0, https_1.onRequest)({ cors: true }, async (req, res) => {
    try {
        if (req.method !== "POST") {
            res.status(405).json({ error: "Method not allowed. Use POST." });
            return;
        }
        const { showroom_id, showroom_name, showroom_phone, showroom_email, service_id, service_title, appointment_date, appointment_time, firstName, lastName, dob, phone, email, specialRequests, bestTimeToCall } = req.body;
        if (!showroom_id || !appointment_date || !appointment_time || !firstName || !lastName || !email || !phone) {
            res.status(400).json({ error: "Missing required booking details." });
            return;
        }
        const refCode = `ON-${Math.floor(100000 + Math.random() * 900000)}`;
        // Write to Firestore database
        const bookingRef = db.collection("appointments").doc();
        const appointmentData = {
            id: bookingRef.id,
            ref_code: refCode,
            showroom_id,
            appointment_date,
            appointment_time,
            service_id,
            service_title,
            customer_name: `${firstName} ${lastName}`,
            customer_dob: dob,
            customer_email: email,
            customer_phone: phone,
            special_requests: specialRequests || "",
            best_time_to_call: bestTimeToCall || "Anytime",
            created_at: admin.firestore.FieldValue.serverTimestamp()
        };
        await bookingRef.set(appointmentData);
        const status = {
            database: "success",
            email: "skipped",
            googleCalendar: "skipped"
        };
        // 2. Dispatch Confirmation Email via Resend API
        const resendApiKey = process.env.RESEND_API_KEY;
        if (resendApiKey) {
            try {
                console.log("Triggering confirmation email via Resend...");
                const resendRes = await fetch("https://api.resend.com/emails", {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${resendApiKey}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        from: "Optic Nest Concierge <concierge@opticnest.com>",
                        to: [email],
                        subject: `Your Optic Nest Appointment is Confirmed - ${refCode}`,
                        html: `
              <div style="font-family: Arial, sans-serif; background-color: #0b0b0b; color: #ffffff; padding: 2.5rem; max-width: 600px; margin: 0 auto; border-radius: 12px; border: 1px solid #f2c319;">
                <h2 style="color: #f2c319; font-weight: 300; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 1rem;">APPOINTMENT CONFIRMED</h2>
                <p>Dear ${firstName},</p>
                <p>We are delighted to confirm your consultation at Optic Nest Eyewear Studio.</p>
                
                <div style="background-color: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); padding: 1.5rem; border-radius: 8px; margin: 2rem 0; line-height: 1.6;">
                  <p style="margin: 0.4rem 0;"><strong>Studio:</strong> ${showroom_name}</p>
                  <p style="margin: 0.4rem 0;"><strong>Service:</strong> ${service_title}</p>
                  <p style="margin: 0.4rem 0;"><strong>Date & Time:</strong> ${appointment_date} at ${appointment_time}</p>
                  <p style="margin: 0.4rem 0;"><strong>Reference Code:</strong> ${refCode}</p>
                </div>

                <p style="color: #a0a0a0; font-size: 0.85rem;">Need to reschedule? Reply directly to this email or call our studio concierge at ${showroom_phone}.</p>
                <p style="margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 1.5rem; font-size: 0.9rem; color: rgba(255,255,255,0.5);">Optic Nest Eyewear Studio</p>
              </div>
            `
                    })
                });
                if (resendRes.ok) {
                    status.email = "success";
                }
                else {
                    console.warn("Resend API error:", await resendRes.text());
                    status.email = "failed";
                }
                // Send internal notification alert to the specific Showroom Manager inbox
                if (showroom_email) {
                    await fetch("https://api.resend.com/emails", {
                        method: "POST",
                        headers: {
                            "Authorization": `Bearer ${resendApiKey}`,
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            from: "Optic Nest Booking Engine <bookings@opticnest.com>",
                            to: [showroom_email],
                            subject: `New Booking Alert - ${appointment_date} at ${appointment_time}`,
                            html: `
                <h3>New Consultation Scheduled</h3>
                <ul>
                  <li><strong>Client:</strong> ${firstName} ${lastName}</li>
                  <li><strong>Phone:</strong> ${phone}</li>
                  <li><strong>Email:</strong> ${email}</li>
                  <li><strong>Service:</strong> ${service_title}</li>
                  <li><strong>Date/Time:</strong> ${appointment_date} at ${appointment_time}</li>
                  <li><strong>Call Preference:</strong> ${bestTimeToCall}</li>
                  <li><strong>Special Requests:</strong> ${specialRequests || 'None'}</li>
                  <li><strong>Ref Code:</strong> ${refCode}</li>
                </ul>
              `
                        })
                    });
                }
            }
            catch (emailErr) {
                console.error("Resend delivery failed:", emailErr);
                status.email = "failed";
            }
        }
        // 3. Sync to Google Calendar using Service Account JWT
        const googleClientEmail = process.env.GOOGLE_CLIENT_EMAIL;
        let googlePrivateKeyPem = process.env.GOOGLE_PRIVATE_KEY;
        const googleCalendarId = process.env.GOOGLE_CALENDAR_ID;
        if (googleClientEmail && googlePrivateKeyPem && googleCalendarId) {
            try {
                console.log("Authenticating with Google OAuth API...");
                googlePrivateKeyPem = googlePrivateKeyPem.replace(/\\n/g, "\n");
                const privateKey = await (0, jose_1.importPKCS8)(googlePrivateKeyPem, "RS256");
                const jwtAssertion = await new jose_1.SignJWT({
                    scope: "https://www.googleapis.com/auth/calendar",
                })
                    .setProtectedHeader({ alg: "RS256" })
                    .setIssuer(googleClientEmail)
                    .setAudience("https://oauth2.googleapis.com/token")
                    .setExpirationTime("1h")
                    .setIssuedAt()
                    .sign(privateKey);
                const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
                    method: "POST",
                    headers: { "Content-Type": "application/x-www-form-urlencoded" },
                    body: new URLSearchParams({
                        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
                        assertion: jwtAssertion,
                    }),
                });
                if (!tokenRes.ok) {
                    throw new Error(`Google token exchange failed: ${await tokenRes.text()}`);
                }
                const tokenData = await tokenRes.json();
                const accessToken = tokenData.access_token;
                const startIsoStr = `${appointment_date}T${appointment_time}:00`;
                const start = new Date(startIsoStr);
                const durationMin = service_id === "child" ? 30 : 45;
                const end = new Date(start.getTime() + durationMin * 60000);
                const eventPayload = {
                    summary: `👁️ [OPTIC NEST] ${firstName} ${lastName} - ${service_title}`,
                    location: showroom_name,
                    description: `
            Customer Details:
            - Client: ${firstName} ${lastName}
            - Phone: ${phone}
            - Email: ${email}
            - DOB: ${dob}
            - Best Time to Call: ${bestTimeToCall}
            
            Special Requests:
            ${specialRequests || 'None'}
            
            Reference Code: ${refCode}
          `,
                    start: {
                        dateTime: start.toISOString(),
                        timeZone: "Asia/Kolkata",
                    },
                    end: {
                        dateTime: end.toISOString(),
                        timeZone: "Asia/Kolkata",
                    },
                    attendees: [{ email }],
                    reminders: {
                        useDefault: false,
                        overrides: [
                            { method: "email", minutes: 1440 },
                            { method: "popup", minutes: 30 },
                        ],
                    },
                };
                const insertRes = await fetch(`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(googleCalendarId)}/events?sendUpdates=all`, {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${accessToken}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(eventPayload),
                });
                if (insertRes.ok) {
                    status.googleCalendar = "success";
                }
                else {
                    console.warn("Google Calendar insert error:", await insertRes.text());
                    status.googleCalendar = "failed";
                }
            }
            catch (gcalErr) {
                console.error("Google Calendar sync failed:", gcalErr);
                status.googleCalendar = "failed";
            }
        }
        res.status(200).json({
            success: true,
            refCode: refCode,
            appointment: appointmentData,
            status: status
        });
    }
    catch (err) {
        console.error("Error in bookAppointment:", err);
        res.status(500).json({ error: err.message });
    }
});
//# sourceMappingURL=index.js.map