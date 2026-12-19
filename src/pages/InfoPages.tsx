// The pages the app stores ask for. Same addresses as the pages of the Approach server (apps/api/public in the app's
// repository), and their text with the company's details, the terms and the rights added; keep the two in step.
import InfoPage, { Draft } from "@/components/InfoPage";

const EMAIL = "info@approach.live";
const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
const COMPANY = "Approach LTD, Haim Zion 8, Jerusalem, Israel";

export const TermsPage = () => (
  <InfoPage title="Terms of Use">
    <h1>Terms of Use</h1>
    <p>
      These terms apply to the Approach app. Approach is run by {COMPANY}. Write to us at <Mail />. By signing up, and at each sign-in, you accept
      these terms.
    </p>

    <h2>Who may use Approach</h2>
    <ul>
      <li>Adults of 18 or older. An account with a date of birth under 18 is closed.</li>
      <li>One account for a phone number, and only with a number that is yours.</li>
      <li>Your first name, date of birth, gender and photos must be true and must show you.</li>
    </ul>

    <h2>How people treat each other</h2>
    <ul>
      <li>
        An approach happens only when both people agree to it. Either of you can end it at any time, in the app or when you meet; respect that at once.
      </li>
      <li>
        No harassment, threats, insults, stalking, pressure, discrimination or unwanted repeated contact, in the app or when you meet. Do not follow or
        look for someone who has ended an approach or said Not For Me.
      </li>
      <li>Do not pretend to be someone else, and do not use Approach for advertising, selling, sex work or anything illegal.</li>
    </ul>

    <h2>What a profile and a message may show</h2>
    <p>
      No nudity or sexual content, no violence, hate or drugs, nothing that involves a child, nobody else's photos, and no phone numbers, links or
      addresses of others. You keep the rights to what you upload, and allow Approach LTD to store it and show it to other users as the app does, until
      you delete it or your account.
    </p>

    <h2>Reports and closed accounts</h2>
    <p>
      Report anyone who breaks these terms: in the app, tap Report. Approach LTD looks into each report and can close an account that breaks these
      terms, with or without a warning. A closed account cannot sign in again, and its phone number cannot open a new one. If you think your account
      was closed by mistake, write to <Mail />.
    </p>

    <h2>Your safety</h2>
    <p>
      Approach shows you people who are near you; it does not check who they are or what they will do. Meet in public places, tell a friend where you
      are, and leave whenever you want. If you are in danger, call the emergency number of the country you are in.
    </p>

    <h2>Boosts</h2>
    <p>
      A man can buy a boost: for one hour his profile is shown more prominently to the women near him. The price is shown in the App Store or Google
      Play before you buy, and Apple or Google take the payment. A boost starts at once and is used up in that hour, so it is not refunded, except
      where the law or the rules of Apple or Google give you a refund; ask them for it. A boost does not promise that anyone approaches you.
    </p>

    <h2>What Approach LTD answers for</h2>
    <p>
      Approach is offered as it is. Approach LTD does not promise that you meet anyone, that other users are who they say, or that the app always works.
      Approach LTD is not responsible for what users say or do, in the app or when they meet. As far as the law allows, Approach LTD is not liable for
      indirect loss, and its liability to you is limited to what you paid it in the last 12 months. Nothing here takes away a right the law of your
      country gives you as a consumer.
    </p>

    <h2>Ending</h2>
    <p>
      You can stop using Approach at any time, and delete your account in the app under Me, Settings, Delete my account. Approach LTD can stop the
      service, and says so in the app first.
    </p>

    <h2>Changes, law and disputes</h2>
    <p>
      When these terms change, the app shows the new version and asks you to accept it before you go on. The law of Israel applies, and the courts of
      Jerusalem decide disputes, unless the law of your country gives you the right to go to a court there.
    </p>
  </InfoPage>
);

export const PrivacyPage = () => (
  <InfoPage title="Privacy Policy">
    <h1>Privacy Policy</h1>
    <p>This policy says what the Approach app and this website do with your data.</p>

    <h2>Who is responsible</h2>
    <p>
      {COMPANY}. Write to <Mail /> about privacy.
    </p>

    <h2>What Approach keeps about you, and why</h2>
    <ul>
      <li>
        <strong>Your phone number</strong>, to sign you in with a code sent by text message.
      </li>
      <li>
        <strong>Your first name, date of birth and gender.</strong> The date of birth shows that you are 18 or older and gives the age on your profile.
        Your gender decides your role in the app.
      </li>
      <li>
        <strong>Your photos, your video if you add one, and your bio:</strong> your profile. A man's profile is shown to women within 150 metres of him.
        A woman's profile is shown only to a man she allows to approach her, and only until that approach is over.
      </li>
      <li>
        <strong>Your position</strong>, only while the app is open: to find who is within 150 metres, to guide the two people of an approach to each
        other, and for the map of busy places, which counts people without saying who they are. Approach keeps only your latest position. It is never
        shown to another user: during an approach the two of you see how far apart you are and, in the last 50 metres, in which direction the other one
        is.
      </li>
      <li>
        <strong>What you do in the app:</strong> the signals you send and answer, what you choose about other people (Not For Me, Maybe Later), and each
        approach with its times, how it ended and whether the two of you met.
      </li>
      <li>
        <strong>When you use the app:</strong> when you signed up and signed in, when you last used the app, and which version of the terms you accepted
        and when (the app asks at every sign-in, so that is when you last signed in).
      </li>
      <li>
        <strong>The messages</strong> the two people of an approach write to each other.
      </li>
      <li>
        <strong>Reports</strong> that you make, and reports that are made about you.
      </li>
      <li>
        <strong>Boost purchases:</strong> the store, the product and the number of the purchase. Your payment details stay with Apple or Google.
      </li>
      <li>
        <strong>The notification address of your phone</strong> (its push token), to send you notifications.
      </li>
      <li>
        <strong>The network address you connect from</strong>, for about a day, to limit how often sign-in codes can be asked for and tried.
      </li>
    </ul>
    <p>The people who run Approach can see a profile, and the messages of an approach, when they look into a report or into an account.</p>

    <h2>Who else receives data</h2>
    <ul>
      <li>The text-message service that sends your sign-in code receives your phone number.</li>
      <li>
        Expo's notification service and Apple or Google deliver notifications: they receive the notification address of your phone and the text of each
        notification. A notification never says who it is from.
      </li>
      <li>
        Apple or Google handle a boost purchase, and RevenueCat confirms it to Approach. RevenueCat receives a number that stands for your account, not
        your name and not your phone number.
      </li>
      <li>Apple or Google draw the map on your phone, and so learn which part of the map you look at.</li>
      <li>OpenCage, which names the streets of busy places, receives the centre of a square of the map, never the position of a person.</li>
      <li>The company that hosts Approach's server, and the storage that holds its backups.</li>
    </ul>
    <Draft>the name of the company that hosts the server and its backups, and the countries in which these companies keep data.</Draft>
    <p>Approach shows no advertising, does not follow you across other apps or websites, and sells no data.</p>

    <h2>How long it is kept</h2>
    <ul>
      <li>Your position: only the latest one. It is deleted 24 hours after it was sent, when you log out, and when you delete your account.</li>
      <li>Messages: 30 days after they were written, or later while a report about their approach waits to be looked at.</li>
      <li>
        Reports: 365 days after they were made. A record of who reported whom, and when, stays, so that the two of you are not shown to each other
        again; so does the note of what was decided about the report.
      </li>
      <li>The note of a sign-in code, which holds the number it was sent to: one day.</li>
      <li>
        The record of a sign-in, which holds when you signed in: until one day after that sign-in would have run out, 31 days at most. The time of your
        last sign-in is also kept as the time you accepted the terms.
      </li>
      <li>Your profile: until you delete your account. What stays after that is listed under "When you delete your account".</li>
    </ul>
    <p>The clean-up runs once an hour, so each of these can last up to an hour longer.</p>
    <p>Backups of the database go back up to 7 days: for that long they still hold what was changed or deleted here, earlier positions included.</p>

    <h2>When you delete your account</h2>
    <p>
      Your first name, date of birth, bio, phone number, photos, video, your position and the notification address of your phone are deleted, and a
      boost that is still running ends. Approach keeps a record without your name and without your phone number: your gender, when you signed up, last
      used the app and deleted the account, which version of the terms you accepted and when (that is, when you last signed in), a keyed hash of your
      phone number (a value by which Approach recognises the number if it signs up again, without keeping the number itself), whether and why the
      account was closed or opened again, what you and others chose about each other, your signals, your purchases, and the record of your approaches
      with the cool-off after one. With it, a closed account stays closed and a Not For Me still holds if the same number signs up again. Approach keeps
      this record for as long as the service runs. Messages, reports, the note of a sign-in code, the network address you connected from, the record of
      your sign-ins and the backups stay for the times given above.
    </p>

    <h2>This website</h2>
    <p>
      The Support form on this website sends Approach LTD the name, e-mail address and message you enter, so that we can answer you. A hashed network
      fingerprint is used to prevent abuse of the form.
    </p>

    <h2>Your choices</h2>
    <ul>
      <li>
        Delete your account in the app (Me, Settings, Delete my account) or as the page <a href="/delete-account">Delete your account</a> says.
      </li>
      <li>
        Switch off the location or the notifications for Approach in the settings of your phone. Without the location the app cannot show who is near
        you.
      </li>
    </ul>

    <h2>Your rights</h2>
    <p>
      You may ask to see the data Approach keeps about you, to have it corrected or deleted, to receive it in a common file format, and to object to
      its use or have it limited. Write to <Mail /> from the e-mail address you want the answer at, with the phone number of your account; Approach LTD
      may ask you to show that the number is yours, and answers within 30 days. You may also complain to the Privacy Protection Authority of Israel, or
      to the data protection authority of the country you live in.
    </p>

    <h2>Age</h2>
    <p>Approach is for people of 18 or older. An account with a date of birth under 18 is closed, and that date is not kept.</p>
  </InfoPage>
);

export const SupportPage = () => (
  <InfoPage title="Support">
    <h1>Support</h1>
    <p>
      Write to <Mail />, or use the Support form at the bottom of this page.
    </p>
    <p>Support answers within 3 days.</p>

    <h2>Report someone</h2>
    <p>
      In the app, tap Report. You find it during an approach, on a profile, and for 24 hours after an approach on the Me tab, under Report the last
      approach. The two of you are not shown to each other again, and the other person is not told that you reported.
    </p>

    <h2>Delete your account</h2>
    <p>
      In the app: Me, Settings, Delete my account. Without the app: the page <a href="/delete-account">Delete your account</a>.
    </p>

    <h2>If you are in danger</h2>
    <p>Call the emergency number of the country you are in. Approach's support does not answer at once.</p>
  </InfoPage>
);

export const ChildSafetyPage = () => (
  <InfoPage title="Child safety standards">
    <h1>Child safety standards</h1>
    <p>Approach is for adults. These are its rules against the sexual abuse and exploitation of children, and what happens when someone breaks them.</p>

    <h2>Nobody under 18</h2>
    <p>
      Everyone gives a date of birth when they sign up. An account with a date of birth under 18 is closed at once. It stays closed: entering another
      date does not open it.
    </p>

    <h2>What is forbidden</h2>
    <p>
      Any content or behaviour that sexualises, grooms, exploits or endangers a child, including child sexual abuse material. This holds for photos,
      videos, profile texts and messages.
    </p>

    <h2>How to report</h2>
    <p>
      In the app, tap Report and choose Child safety. You find Report during an approach, on a profile, and for 24 hours after an approach on the Me
      tab. Without the app, write to the contact below.
    </p>

    <h2>What happens then</h2>
    <p>
      The person who looks into a report sees both people's profiles and the messages of the approach, and can close an account. A closed account cannot
      sign in again, and deleting it does not open the phone number for a new one.
    </p>
    <p>
      A child-safety report is looked at within 3 days. Child sexual abuse material is removed, the account that shared it is closed, and Approach LTD
      reports it to the Israel Police and to any other authority the law requires.
    </p>

    <h2>Contact</h2>
    <p>
      {COMPANY}, <Mail />.
    </p>
  </InfoPage>
);

export const DeleteAccountPage = () => (
  <InfoPage title="Delete your account">
    <h1>Delete your Approach account</h1>
    <p>
      In the app you delete your account under Me, Settings, Delete my account. This cannot be undone.
    </p>

    <h2>What is deleted</h2>
    <p>
      Your first name, date of birth, bio, phone number, photos, video, your position and the notification address of your phone. A boost that is still
      running ends.
    </p>

    <h2>What is kept</h2>
    <p>
      Approach keeps a record without your name and without your phone number: your gender, when you signed up, last used the app and deleted the
      account, which version of the terms you accepted and when (the app asks at every sign-in, so that is when you last signed in), a keyed hash of your
      phone number (a value by which Approach recognises the number if it signs up again, without keeping the number itself), whether and why the
      account was closed or opened again, what you and others chose about each other, your signals, your purchases, and the record of your approaches
      with the cool-off after one. With it, a closed account stays closed and a Not For Me still holds if the same number signs up again. Approach keeps
      this record for as long as the service runs.
    </p>
    <p>
      Messages are deleted 30 days after they were written, or later while a report about their approach waits to be looked at. Reports are deleted 365
      days after they were made. The note of a sign-in code, which holds the number it was sent to, is deleted one day after the code was sent; the
      network address you connected from, after about a day. The record of your sign-ins is deleted within 31 days, apart from the time of the last one,
      kept as the time you accepted the terms. The clean-up runs once an hour, so each of these can last up to an hour longer. Backups of the database go
      back up to 7 days: for that long they still hold what was deleted. The <a href="/legal/privacy">Privacy Policy</a> says more.
    </p>

    <h2>Without the app</h2>
    <p>
      If you no longer have the app, write to <Mail /> with the phone number of the account.
    </p>
    <Draft>
      the form that deletes the account here, with a code sent to your phone number by text message. It runs on Approach's server and is linked here
      once that server is online.
    </Draft>
  </InfoPage>
);
