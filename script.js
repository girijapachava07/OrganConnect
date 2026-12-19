console.log("Welcome to OrganConnect!");

alert("Welcome to OrganConnect!");

function searchOrgan() {

    const organ = document.getElementById("organ").value;
    const city = document.getElementById("city").value.trim();
    const results = document.getElementById("results");

    if (organ === "" || city === "") {
        results.innerHTML = "<p>Please select an organ and enter a city.</p>";
        return;
    }

    results.innerHTML = `
        <div class="card">
            <h3>Search Details</h3>
            <p>Selected Organ: ${organ}</p>
            <p>Selected City: ${city}</p>
            <p>No hospital availability records are connected yet.</p>
            <p>We will connect hospital records in a later step.</p>
        </div>
    `;
}

function sendMessage(inputId = "userMessage", chatBoxId = "chatBox") {

    const input = document.getElementById(inputId);
    const chatBox = document.getElementById(chatBoxId);

    if (!input || !chatBox) return;

    const message = input.value.trim();
    if (message === "") return;

    const userDiv = document.createElement("div");
    userDiv.className = "user-message";
    userDiv.textContent = message;
    chatBox.appendChild(userDiv);

    const question = message.toLowerCase();

    const language =
        localStorage.getItem("organConnectLanguage") || "en";

    const replies = {
        en: {
            hello: "Hello! Welcome to OrganConnect. How can I help you?",
            register: "Visit the Hospital Registration page and fill in the required details.",
            login: "Visit the Hospital Login page and enter your hospital credentials.",
            search: "Open Organ Search, select an organ and enter a city.",
            report: "Open Medical Reports. Use fictional files in this prototype.",
            organ: "Hospitals can submit availability information through Add Organ Availability. Medical suitability and allocation must be decided by authorized professionals.",
            dashboard: "The Dashboard provides access to Organ Availability, Organ Search, Hospital Profile and Medical Reports.",
            about: "OrganConnect is a hospital-based platform that helps hospitals share organ availability information and coordinate with other hospitals.",
            how: "Hospitals register on OrganConnect, share organ availability information, and search for information shared by nearby hospitals. Hospitals coordinate directly, while all medical decisions are handled by authorized professionals.",
            add: "To add organ availability, open Add Organ Availability from the dashboard. Enter the hospital details, select the organ, blood group, city and availability status, then submit the information.",
profile: "Open Hospital Profile from your dashboard to view your hospital details. You can update them when profile editing is enabled.",
languages: "OrganConnect supports six languages: English, Telugu, Hindi, Tamil, Kannada and Malayalam.",
free: "OrganConnect is currently a demonstration project. Its prototype features are available for demonstration, but real hospital services are not connected.",
navigate: "Use the Dashboard to access Organ Availability, Organ Search, Hospital Profile and Medical Reports. Use the navigation links to move between pages.",
support: "For assistance with OrganConnect, contact your project support team or the hospital administrator. This prototype does not have a live support service.",            
searchHelp: "Open Organ Search, select an organ such as kidney, liver, heart or lungs, enter a city and click Search. This prototype is not connected to real hospital availability data.",
demo: "OrganConnect is currently a demonstration prototype. It is not connected to real hospitals or live organ availability records. All information displayed is for demonstration only.",
reportHelp: "Open Medical Reports from the dashboard. Enter the hospital name and a fictional reference ID, select a report type and choose a sample file. This prototype does not securely store or process medical records. Never upload real patient reports.",
troubleshoot: "If something is not working, check that all required fields are filled in, verify your internet connection, refresh the page and try again. If the problem continues, contact your project support team. This prototype does not have real authentication or backend services.",
default: "I can help with registration, login, organ search, availability, reports and dashboard navigation."
        },
        te: {
            hello: "నమస్కారం! OrganConnect కు స్వాగతం. నేను మీకు ఎలా సహాయం చేయగలను?",
            register: "హాస్పిటల్ రిజిస్ట్రేషన్ పేజీకి వెళ్లి అవసరమైన వివరాలను నమోదు చేయండి.",
            login: "హాస్పిటల్ లాగిన్ పేజీకి వెళ్లి మీ వివరాలను నమోదు చేయండి.",
            search: "ఆర్గన్ సెర్చ్ పేజీని తెరిచి అవయవాన్ని మరియు నగరాన్ని ఎంచుకోండి.",
            report: "మెడికల్ రిపోర్ట్స్ పేజీని తెరవండి. ఈ నమూనా వెబ్‌సైట్‌లో కల్పిత ఫైళ్లను మాత్రమే ఉపయోగించండి.",
            organ: "హాస్పిటల్స్ Add Organ Availability పేజీలో సమాచారాన్ని నమోదు చేయవచ్చు. వైద్య నిర్ణయాలు నిపుణులే తీసుకోవాలి.",
            dashboard: "డాష్‌బోర్డ్‌లో ఆర్గన్ అవైలబిలిటీ, సెర్చ్, ప్రొఫైల్ మరియు రిపోర్ట్స్ ఉంటాయి.",
            about: "OrganConnect అనేది ఆసుపత్రులు అవయవాల లభ్యత సమాచారాన్ని పంచుకోవడానికి మరియు ఇతర ఆసుపత్రులతో సమన్వయం చేసుకోవడానికి సహాయపడే వేదిక.",
            how: "ఆసుపత్రులు OrganConnectలో నమోదు చేసుకుని, అవయవాల లభ్యత సమాచారాన్ని పంచుకుంటాయి మరియు సమీప ఆసుపత్రుల సమాచారాన్ని వెతుకుతాయి. వైద్య నిర్ణయాలను అర్హత కలిగిన వైద్య నిపుణులే తీసుకుంటారు.",
            add: "అవయవాల లభ్యతను జోడించడానికి డాష్‌బోర్డ్‌లో Add Organ Availability తెరవండి. ఆసుపత్రి వివరాలు, అవయవం, రక్త వర్గం, నగరం మరియు లభ్యత స్థితిని నమోదు చేసి సమర్పించండి.",
profile: "మీ ఆసుపత్రి వివరాలను చూడటానికి డాష్‌బోర్డ్‌లో Hospital Profile తెరవండి. ప్రొఫైల్ సవరణ అందుబాటులో ఉన్నప్పుడు వివరాలను నవీకరించవచ్చు.",
languages: "OrganConnect ఆరు భాషలకు మద్దతు ఇస్తుంది: ఇంగ్లీష్, తెలుగు, హిందీ, తమిళం, కన్నడ మరియు మలయాళం.",
free: "OrganConnect ప్రస్తుతం ఒక డెమో ప్రాజెక్ట్. దీని ప్రోటోటైప్ ఫీచర్లు ప్రదర్శన కోసం అందుబాటులో ఉన్నాయి. నిజమైన ఆసుపత్రి సేవలు ఇంకా అనుసంధానించబడలేదు.",
navigate: "అవయవాల లభ్యత, అవయవాల శోధన, ఆసుపత్రి ప్రొఫైల్ మరియు మెడికల్ రిపోర్ట్స్ కోసం డాష్‌బోర్డ్‌ను ఉపయోగించండి. పేజీల మధ్య మారడానికి నావిగేషన్ లింక్‌లను ఉపయోగించండి.",
support: "OrganConnect సహాయం కోసం మీ ప్రాజెక్ట్ సపోర్ట్ టీమ్ లేదా ఆసుపత్రి నిర్వాహకుడిని సంప్రదించండి. ఈ ప్రోటోటైప్‌లో ప్రత్యక్ష సపోర్ట్ సేవ లేదు.",            
searchHelp: "Organ Search తెరిచి కిడ్నీ, కాలేయం, గుండె లేదా ఊపిరితిత్తులను ఎంచుకోండి. నగరాన్ని నమోదు చేసి Search క్లిక్ చేయండి. ఈ ప్రోటోటైప్ నిజమైన ఆసుపత్రుల సమాచారంతో అనుసంధానించబడలేదు.",
demo: "OrganConnect ప్రస్తుతం ఒక డెమో ప్రోటోటైప్ మాత్రమే. ఇది నిజమైన ఆసుపత్రులు లేదా ప్రత్యక్ష అవయవాల లభ్యత రికార్డులతో అనుసంధానించబడలేదు. చూపించే సమాచారం ప్రదర్శన కోసం మాత్రమే.",
reportHelp: "డాష్‌బోర్డ్‌లో Medical Reports తెరవండి. ఆసుపత్రి పేరు మరియు కల్పిత రిఫరెన్స్ ID నమోదు చేసి, రిపోర్ట్ రకాన్ని ఎంచుకుని నమూనా ఫైల్‌ను జోడించండి. ఈ ప్రోటోటైప్ వైద్య రికార్డులను సురక్షితంగా నిల్వ చేయదు. నిజమైన రోగుల రిపోర్టులను అప్‌లోడ్ చేయవద్దు.",
troubleshoot: "ఏదైనా పనిచేయకపోతే, అవసరమైన అన్ని వివరాలు నమోదు చేశారో లేదో చూడండి. ఇంటర్నెట్ కనెక్షన్ తనిఖీ చేసి, పేజీని రిఫ్రెష్ చేసి మళ్లీ ప్రయత్నించండి. సమస్య కొనసాగితే మీ ప్రాజెక్ట్ సపోర్ట్ టీమ్‌ను సంప్రదించండి.",
default: "రిజిస్ట్రేషన్, లాగిన్, ఆర్గన్ సెర్చ్ మరియు రిపోర్ట్స్ గురించి నేను సహాయం చేయగలను."
        },
        hi: {
            hello: "नमस्ते! OrganConnect में आपका स्वागत है। मैं आपकी कैसे मदद कर सकता हूँ?",
            register: "Hospital Registration पेज पर जाकर आवश्यक जानकारी भरें।",
            login: "Hospital Login पेज पर जाकर अपनी जानकारी दर्ज करें।",
            search: "Organ Search खोलें और अंग तथा शहर चुनें।",
            report: "Medical Reports पेज खोलें। इस डेमो में केवल काल्पनिक फाइलों का उपयोग करें।",
            organ: "अस्पताल Add Organ Availability पेज पर जानकारी दर्ज कर सकते हैं। चिकित्सा संबंधी निर्णय विशेषज्ञों को लेने चाहिए।",
            dashboard: "Dashboard में Organ Availability, Organ Search, Hospital Profile और Medical Reports उपलब्ध हैं।",
            about: "OrganConnect एक अस्पताल-आधारित प्लेटफॉर्म है जो अस्पतालों को अंगों की उपलब्धता की जानकारी साझा करने और अन्य अस्पतालों के साथ समन्वय करने में मदद करता है।",
            how: "अस्पताल OrganConnect पर पंजीकरण करते हैं, अंगों की उपलब्धता की जानकारी साझा करते हैं और आस-पास के अस्पतालों की जानकारी खोजते हैं। सभी चिकित्सा निर्णय अधिकृत विशेषज्ञों द्वारा लिए जाते हैं।",
            add: "अंगों की उपलब्धता जोड़ने के लिए डैशबोर्ड में Add Organ Availability खोलें। अस्पताल का विवरण, अंग, रक्त समूह, शहर और उपलब्धता की स्थिति भरकर जानकारी जमा करें।",
profile: "अपने अस्पताल का विवरण देखने के लिए डैशबोर्ड में Hospital Profile खोलें। प्रोफ़ाइल संपादन उपलब्ध होने पर आप जानकारी अपडेट कर सकते हैं।",
languages: "OrganConnect छह भाषाओं का समर्थन करता है: अंग्रेज़ी, तेलुगु, हिंदी, तमिल, कन्नड़ और मलयालम।",
free: "OrganConnect फिलहाल एक डेमो प्रोजेक्ट है। इसके प्रोटोटाइप फीचर्स प्रदर्शन के लिए उपलब्ध हैं। वास्तविक अस्पताल सेवाएँ इससे जुड़ी नहीं हैं।",
navigate: "अंगों की उपलब्धता, अंगों की खोज, अस्पताल प्रोफ़ाइल और मेडिकल रिपोर्ट देखने के लिए डैशबोर्ड का उपयोग करें। पेज बदलने के लिए नेविगेशन लिंक का उपयोग करें।",
support: "OrganConnect की सहायता के लिए अपनी प्रोजेक्ट सपोर्ट टीम या अस्पताल प्रशासक से संपर्क करें। इस प्रोटोटाइप में लाइव सपोर्ट सेवा उपलब्ध नहीं है।",           
searchHelp: "Organ Search खोलें, किडनी, लिवर, हृदय या फेफड़ों को चुनें। शहर दर्ज करें और Search पर क्लिक करें। यह प्रोटोटाइप वास्तविक अस्पतालों के डेटा से जुड़ा नहीं है।",
demo: "OrganConnect फिलहाल एक डेमो प्रोटोटाइप है। यह वास्तविक अस्पतालों या लाइव अंग उपलब्धता रिकॉर्ड से जुड़ा नहीं है। दिखाई गई जानकारी केवल प्रदर्शन के लिए है।",
reportHelp: "डैशबोर्ड में Medical Reports खोलें। अस्पताल का नाम और एक काल्पनिक रेफरेंस ID दर्ज करें, रिपोर्ट का प्रकार चुनें और नमूना फ़ाइल जोड़ें। यह प्रोटोटाइप मेडिकल रिकॉर्ड को सुरक्षित रूप से संग्रहीत नहीं करता। वास्तविक मरीजों की रिपोर्ट अपलोड न करें।",
troubleshoot: "अगर कुछ काम नहीं कर रहा है, तो सभी आवश्यक जानकारी भरें, इंटरनेट कनेक्शन जांचें, पेज को रिफ्रेश करें और दोबारा कोशिश करें। समस्या बनी रहने पर अपनी प्रोजेक्ट सपोर्ट टीम से संपर्क करें।",
default: "मैं रजिस्ट्रेशन, लॉगिन, ऑर्गन सर्च और रिपोर्ट्स में मदद कर सकता हूँ।"
        },
        ta: {
            hello: "வணக்கம்! OrganConnect-க்கு வரவேற்கிறோம். நான் எப்படி உதவலாம்?",
            register: "Hospital Registration பக்கத்திற்குச் சென்று தேவையான விவரங்களை நிரப்பவும்.",
            login: "Hospital Login பக்கத்திற்குச் சென்று உங்கள் விவரங்களை உள்ளிடவும்.",
            search: "Organ Search பக்கத்தைத் திறந்து உறுப்பையும் நகரத்தையும் தேர்ந்தெடுக்கவும்.",
            report: "Medical Reports பக்கத்தைத் திறக்கவும். இந்த மாதிரியில் கற்பனை கோப்புகளை மட்டும் பயன்படுத்தவும்.",
            organ: "மருத்துவமனைகள் Add Organ Availability பக்கத்தில் தகவல்களைச் சமர்ப்பிக்கலாம். மருத்துவ முடிவுகளை நிபுணர்கள் எடுக்க வேண்டும்.",
            dashboard: "Dashboard-ல் Organ Availability, Organ Search, Hospital Profile மற்றும் Medical Reports உள்ளன.",
            about: "OrganConnect என்பது மருத்துவமனைகள் உறுப்புகளின் கிடைக்கும் தகவலைப் பகிர்ந்து மற்ற மருத்துவமனைகளுடன் ஒருங்கிணைக்க உதவும் தளமாகும்.",
            how: "மருத்துவமனைகள் OrganConnect-இல் பதிவு செய்து, உறுப்புகளின் கிடைக்கும் தகவலைப் பகிர்ந்து, அருகிலுள்ள மருத்துவமனைகளின் தகவலைத் தேடுகின்றன. அனைத்து மருத்துவ முடிவுகளையும் அங்கீகரிக்கப்பட்ட நிபுணர்களே எடுக்கிறார்கள்.",
            add: "உறுப்புகளின் கிடைக்கும் தகவலைச் சேர்க்க, டாஷ்போர்டில் Add Organ Availability என்பதைத் திறக்கவும். மருத்துவமனை விவரங்கள், உறுப்பு, இரத்த வகை, நகரம் மற்றும் கிடைக்கும் நிலையை நிரப்பிச் சமர்ப்பிக்கவும்.",
profile: "உங்கள் மருத்துவமனை விவரங்களைக் காண டாஷ்போர்டில் Hospital Profile என்பதைத் திறக்கவும். சுயவிவரத் திருத்தம் கிடைக்கும்போது விவரங்களைப் புதுப்பிக்கலாம்.",
languages: "OrganConnect ஆறு மொழிகளை ஆதரிக்கிறது: ஆங்கிலம், தெலுங்கு, இந்தி, தமிழ், கன்னடம் மற்றும் மலையாளம்.",
free: "OrganConnect தற்போது ஒரு டெமோ திட்டமாகும். இதன் முன்மாதிரி அம்சங்கள் காட்சிக்காக உள்ளன. உண்மையான மருத்துவமனைச் சேவைகள் இதில் இணைக்கப்படவில்லை.",
navigate: "உறுப்புகளின் கிடைக்கும் தகவல், உறுப்பு தேடல், மருத்துவமனை சுயவிவரம் மற்றும் மருத்துவ அறிக்கைகளுக்காக டாஷ்போர்டைப் பயன்படுத்தவும். பக்கங்களுக்கு இடையில் செல்ல வழிசெலுத்தல் இணைப்புகளைப் பயன்படுத்தவும்.",
support: "OrganConnect உதவிக்கு உங்கள் திட்ட ஆதரவுக் குழு அல்லது மருத்துவமனை நிர்வாகியைத் தொடர்புகொள்ளவும். இந்த முன்மாதிரியில் நேரடி ஆதரவு சேவை இல்லை.",           
searchHelp: "Organ Search திறந்து சிறுநீரகம், கல்லீரல், இதயம் அல்லது நுரையீரலைத் தேர்ந்தெடுக்கவும். நகரத்தை உள்ளிட்டு Search கிளிக் செய்யவும். இந்த முன்மாதிரி உண்மையான மருத்துவமனைத் தரவுடன் இணைக்கப்படவில்லை.",
demo: "OrganConnect தற்போது ஒரு டெமோ முன்மாதிரி மட்டுமே. இது உண்மையான மருத்துவமனைகள் அல்லது நேரடி உறுப்பு கிடைக்கும் பதிவுகளுடன் இணைக்கப்படவில்லை. காட்டப்படும் தகவல்கள் காட்சிக்காக மட்டுமே.",
reportHelp: "டாஷ்போர்டில் Medical Reports திறக்கவும். மருத்துவமனைப் பெயர் மற்றும் கற்பனையான குறிப்பு ID உள்ளிட்டு, அறிக்கை வகையைத் தேர்ந்தெடுத்து மாதிரி கோப்பைச் சேர்க்கவும். இந்த முன்மாதிரி மருத்துவப் பதிவுகளைப் பாதுகாப்பாகச் சேமிக்காது. உண்மையான நோயாளர் அறிக்கைகளைப் பதிவேற்ற வேண்டாம்.",
troubleshoot: "ஏதேனும் செயல்படவில்லை என்றால், தேவையான அனைத்து விவரங்களையும் நிரப்பியுள்ளீர்களா எனச் சரிபார்க்கவும். இணைய இணைப்பைச் சரிபார்த்து, பக்கத்தைப் புதுப்பித்து மீண்டும் முயற்சிக்கவும். சிக்கல் தொடர்ந்தால் திட்ட ஆதரவுக் குழுவைத் தொடர்புகொள்ளவும்.",
default: "பதிவு, உள்நுழைவு, உறுப்பு தேடல் மற்றும் அறிக்கைகள் குறித்து உதவ முடியும்."
        },
        kn: {
            hello: "ನಮಸ್ಕಾರ! OrganConnect ಗೆ ಸ್ವಾಗತ. ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
            register: "Hospital Registration ಪುಟಕ್ಕೆ ಹೋಗಿ ಅಗತ್ಯ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
            login: "Hospital Login ಪುಟಕ್ಕೆ ಹೋಗಿ ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",
            search: "Organ Search ತೆರೆಯಿರಿ ಮತ್ತು ಅಂಗ ಹಾಗೂ ನಗರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
            report: "Medical Reports ಪುಟವನ್ನು ತೆರೆಯಿರಿ. ಈ ಮಾದರಿಯಲ್ಲಿ ಕಾಲ್ಪನಿಕ ಫೈಲ್‌ಗಳನ್ನು ಮಾತ್ರ ಬಳಸಿ.",
            organ: "ಆಸ್ಪತ್ರೆಗಳು Add Organ Availability ಪುಟದಲ್ಲಿ ಮಾಹಿತಿಯನ್ನು ಸಲ್ಲಿಸಬಹುದು. ವೈದ್ಯಕೀಯ ನಿರ್ಧಾರಗಳನ್ನು ತಜ್ಞರು ತೆಗೆದುಕೊಳ್ಳಬೇಕು.",
            dashboard: "Dashboard ನಲ್ಲಿ Organ Availability, Organ Search, Hospital Profile ಮತ್ತು Medical Reports ಇವೆ.",
            about: "OrganConnect ಆಸ್ಪತ್ರೆಗಳು ಅಂಗಗಳ ಲಭ್ಯತೆಯ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಮತ್ತು ಇತರ ಆಸ್ಪತ್ರೆಗಳೊಂದಿಗೆ ಸಮನ್ವಯ ಸಾಧಿಸಲು ಸಹಾಯ ಮಾಡುವ ವೇದಿಕೆಯಾಗಿದೆ.",
            how: "ಆಸ್ಪತ್ರೆಗಳು OrganConnect ನಲ್ಲಿ ನೋಂದಾಯಿಸಿಕೊಂಡು, ಅಂಗಗಳ ಲಭ್ಯತೆಯ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ ಮತ್ತು ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳ ಮಾಹಿತಿಯನ್ನು ಹುಡುಕುತ್ತವೆ. ಎಲ್ಲಾ ವೈದ್ಯಕೀಯ ನಿರ್ಧಾರಗಳನ್ನು ಅಧಿಕೃತ ತಜ್ಞರು ತೆಗೆದುಕೊಳ್ಳುತ್ತಾರೆ.",
            add: "ಅಂಗಗಳ ಲಭ್ಯತೆಯನ್ನು ಸೇರಿಸಲು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ Add Organ Availability ತೆರೆಯಿರಿ. ಆಸ್ಪತ್ರೆಯ ವಿವರಗಳು, ಅಂಗ, ರಕ್ತದ ಗುಂಪು, ನಗರ ಮತ್ತು ಲಭ್ಯತೆಯ ಸ್ಥಿತಿಯನ್ನು ನಮೂದಿಸಿ ಸಲ್ಲಿಸಿ.",
profile: "ನಿಮ್ಮ ಆಸ್ಪತ್ರೆಯ ವಿವರಗಳನ್ನು ನೋಡಲು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ Hospital Profile ತೆರೆಯಿರಿ. ಪ್ರೊಫೈಲ್ ಸಂಪಾದನೆ ಲಭ್ಯವಾದಾಗ ವಿವರಗಳನ್ನು ನವೀಕರಿಸಬಹುದು.",
languages: "OrganConnect ಆರು ಭಾಷೆಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ: ಇಂಗ್ಲಿಷ್, ತೆಲುಗು, ಹಿಂದಿ, ತಮಿಳು, ಕನ್ನಡ ಮತ್ತು ಮಲಯಾಳಂ.",
free: "OrganConnect ಪ್ರಸ್ತುತ ಒಂದು ಡೆಮೋ ಯೋಜನೆಯಾಗಿದೆ. ಇದರ ಪ್ರೋಟೋಟೈಪ್ ವೈಶಿಷ್ಟ್ಯಗಳು ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ಲಭ್ಯವಿವೆ. ನೈಜ ಆಸ್ಪತ್ರೆ ಸೇವೆಗಳು ಇದಕ್ಕೆ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ.",
navigate: "ಅಂಗಗಳ ಲಭ್ಯತೆ, ಅಂಗಗಳ ಹುಡುಕಾಟ, ಆಸ್ಪತ್ರೆಯ ಪ್ರೊಫೈಲ್ ಮತ್ತು ವೈದ್ಯಕೀಯ ವರದಿಗಳನ್ನು ನೋಡಲು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಬಳಸಿ. ಪುಟಗಳ ನಡುವೆ ಹೋಗಲು ನ್ಯಾವಿಗೇಶನ್ ಲಿಂಕ್‌ಗಳನ್ನು ಬಳಸಿ.",
support: "OrganConnect ಸಹಾಯಕ್ಕಾಗಿ ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್ ಬೆಂಬಲ ತಂಡ ಅಥವಾ ಆಸ್ಪತ್ರೆಯ ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ. ಈ ಪ್ರೋಟೋಟೈಪ್‌ನಲ್ಲಿ ನೇರ ಬೆಂಬಲ ಸೇವೆ ಇಲ್ಲ.",           
searchHelp: "Organ Search ತೆರೆಯಿರಿ, ಮೂತ್ರಪಿಂಡ, ಯಕೃತ್ತು, ಹೃದಯ ಅಥವಾ ಶ್ವಾಸಕೋಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ. ನಗರವನ್ನು ನಮೂದಿಸಿ Search ಕ್ಲಿಕ್ ಮಾಡಿ. ಈ ಪ್ರೋಟೋಟೈಪ್ ನೈಜ ಆಸ್ಪತ್ರೆಯ ಮಾಹಿತಿಗೆ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ.",
demo: "OrganConnect ಪ್ರಸ್ತುತ ಒಂದು ಡೆಮೋ ಪ್ರೋಟೋಟೈಪ್ ಆಗಿದೆ. ಇದು ನೈಜ ಆಸ್ಪತ್ರೆಗಳು ಅಥವಾ ನೇರ ಅಂಗ ಲಭ್ಯತೆ ದಾಖಲೆಗಳಿಗೆ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ. ತೋರಿಸಲಾದ ಮಾಹಿತಿಯು ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ಮಾತ್ರ.",
reportHelp: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ Medical Reports ತೆರೆಯಿರಿ. ಆಸ್ಪತ್ರೆಯ ಹೆಸರು ಮತ್ತು ಕಾಲ್ಪನಿಕ ರೆಫರೆನ್ಸ್ ID ನಮೂದಿಸಿ, ವರದಿ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಮಾದರಿ ಫೈಲ್ ಸೇರಿಸಿ. ಈ ಪ್ರೋಟೋಟೈಪ್ ವೈದ್ಯಕೀಯ ದಾಖಲೆಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ. ನೈಜ ರೋಗಿಗಳ ವರದಿಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ.",
troubleshoot: "ಏನಾದರೂ ಕೆಲಸ ಮಾಡದಿದ್ದರೆ, ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿದ್ದೀರಾ ಎಂದು ಪರಿಶೀಲಿಸಿ. ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ, ಪುಟವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ. ಸಮಸ್ಯೆ ಮುಂದುವರಿದರೆ ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್ ಬೆಂಬಲ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.",
default: "ನೋಂದಣಿ, ಲಾಗಿನ್, ಅಂಗ ಹುಡುಕಾಟ ಮತ್ತು ವರದಿಗಳಲ್ಲಿ ನಾನು ಸಹಾಯ ಮಾಡಬಹುದು."
        },
        ml: {
            hello: "നമസ്കാരം! OrganConnect-ലേക്ക് സ്വാഗതം. ഞാൻ എങ്ങനെ സഹായിക്കണം?",
            register: "Hospital Registration പേജിൽ പോയി ആവശ്യമായ വിവരങ്ങൾ നൽകുക.",
            login: "Hospital Login പേജിൽ പോയി നിങ്ങളുടെ വിവരങ്ങൾ നൽകുക.",
            search: "Organ Search തുറന്ന് അവയവവും നഗരവും തിരഞ്ഞെടുക്കുക.",
            report: "Medical Reports പേജ് തുറക്കുക. ഈ മാതൃകയിൽ സാങ്കൽപ്പിക ഫയലുകൾ മാത്രം ഉപയോഗിക്കുക.",
            organ: "ആശുപത്രികൾക്ക് Add Organ Availability പേജിൽ വിവരങ്ങൾ നൽകാം. മെഡിക്കൽ തീരുമാനങ്ങൾ വിദഗ്ധരാണ് എടുക്കേണ്ടത്.",
            dashboard: "Dashboard-ൽ Organ Availability, Organ Search, Hospital Profile, Medical Reports എന്നിവ ലഭ്യമാണ്.",
            about: "OrganConnect ആശുപത്രികൾക്ക് അവയവങ്ങളുടെ ലഭ്യതാ വിവരങ്ങൾ പങ്കിടാനും മറ്റ് ആശുപത്രികളുമായി ഏകോപിപ്പിക്കാനും സഹായിക്കുന്ന ഒരു പ്ലാറ്റ്‌ഫോമാണ്.",
            how: "ആശുപത്രികൾ OrganConnect-ൽ രജിസ്റ്റർ ചെയ്ത് അവയവങ്ങളുടെ ലഭ്യതാ വിവരങ്ങൾ പങ്കിടുകയും സമീപത്തെ ആശുപത്രികളുടെ വിവരങ്ങൾ തിരയുകയും ചെയ്യുന്നു. എല്ലാ മെഡിക്കൽ തീരുമാനങ്ങളും അംഗീകൃത വിദഗ്ധരാണ് എടുക്കുന്നത്.",
            add: "അവയവങ്ങളുടെ ലഭ്യത ചേർക്കാൻ ഡാഷ്‌ബോർഡിൽ Add Organ Availability തുറക്കുക. ആശുപത്രിയുടെ വിവരങ്ങൾ, അവയവം, രക്തഗ്രൂപ്പ്, നഗരം, ലഭ്യതാ നില എന്നിവ നൽകി സമർപ്പിക്കുക.",
profile: "നിങ്ങളുടെ ആശുപത്രിയുടെ വിവരങ്ങൾ കാണാൻ ഡാഷ്‌ബോർഡിൽ Hospital Profile തുറക്കുക. പ്രൊഫൈൽ എഡിറ്റിംഗ് ലഭ്യമാകുമ്പോൾ വിവരങ്ങൾ പുതുക്കാം.",
languages: "OrganConnect ആറ് ഭാഷകളെ പിന്തുണയ്ക്കുന്നു: ഇംഗ്ലീഷ്, തെലുങ്ക്, ഹിന്ദി, തമിഴ്, കന്നഡ, മലയാളം.",
free: "OrganConnect നിലവിൽ ഒരു ഡെമോ പ്രോജക്റ്റാണ്. ഇതിന്റെ പ്രോട്ടോടൈപ്പ് സവിശേഷതകൾ പ്രദർശനത്തിനായി ലഭ്യമാണ്. യഥാർത്ഥ ആശുപത്രി സേവനങ്ങൾ ഇതുമായി ബന്ധിപ്പിച്ചിട്ടില്ല.",
navigate: "അവയവങ്ങളുടെ ലഭ്യത, അവയവ തിരയൽ, ആശുപത്രി പ്രൊഫൈൽ, മെഡിക്കൽ റിപ്പോർട്ടുകൾ എന്നിവയ്ക്കായി ഡാഷ്‌ബോർഡ് ഉപയോഗിക്കുക. പേജുകൾക്കിടയിൽ മാറാൻ നാവിഗേഷൻ ലിങ്കുകൾ ഉപയോഗിക്കുക.",
support: "OrganConnect സഹായത്തിനായി നിങ്ങളുടെ പ്രോജക്റ്റ് പിന്തുണാ ടീമിനെയോ ആശുപത്രി അഡ്മിനിസ്ട്രേറ്ററെയോ ബന്ധപ്പെടുക. ഈ പ്രോട്ടോടൈപ്പിൽ തത്സമയ പിന്തുണാ സേവനം ലഭ്യമല്ല.",           
searchHelp: "Organ Search തുറന്ന് വൃക്ക, കരൾ, ഹൃദയം അല്ലെങ്കിൽ ശ്വാസകോശം തിരഞ്ഞെടുക്കുക. നഗരം നൽകി Search ക്ലിക്ക് ചെയ്യുക. ഈ പ്രോട്ടോടൈപ്പ് യഥാർത്ഥ ആശുപത്രി വിവരങ്ങളുമായി ബന്ധിപ്പിച്ചിട്ടില്ല.",
demo: "OrganConnect നിലവിൽ ഒരു ഡെമോ പ്രോട്ടോടൈപ്പ് മാത്രമാണ്. ഇത് യഥാർത്ഥ ആശുപത്രികളുമായോ തത്സമയ അവയവ ലഭ്യതാ രേഖകളുമായോ ബന്ധിപ്പിച്ചിട്ടില്ല. കാണിക്കുന്ന വിവരങ്ങൾ പ്രദർശനത്തിനായി മാത്രമാണ്.",
reportHelp: "ഡാഷ്‌ബോർഡിൽ Medical Reports തുറക്കുക. ആശുപത്രിയുടെ പേരും സാങ്കൽപ്പിക റഫറൻസ് ID-യും നൽകി റിപ്പോർട്ട് തരം തിരഞ്ഞെടുത്ത് ഒരു മാതൃകാ ഫയൽ ചേർക്കുക. ഈ പ്രോട്ടോടൈപ്പ് മെഡിക്കൽ രേഖകൾ സുരക്ഷിതമായി സൂക്ഷിക്കുന്നില്ല. യഥാർത്ഥ രോഗികളുടെ റിപ്പോർട്ടുകൾ അപ്‌ലോഡ് ചെയ്യരുത്.",
troubleshoot: "എന്തെങ്കിലും പ്രവർത്തിക്കുന്നില്ലെങ്കിൽ ആവശ്യമായ എല്ലാ വിവരങ്ങളും നൽകിയിട്ടുണ്ടോ എന്ന് പരിശോധിക്കുക. ഇന്റർനെറ്റ് കണക്ഷൻ പരിശോധിച്ച് പേജ് പുതുക്കി വീണ്ടും ശ്രമിക്കുക. പ്രശ്നം തുടരുകയാണെങ്കിൽ പ്രോജക്റ്റ് പിന്തുണാ ടീമിനെ ബന്ധപ്പെടുക.",
default: "രജിസ്ട്രേഷൻ, ലോഗിൻ, അവയവ തിരച്ചിൽ, റിപ്പോർട്ടുകൾ എന്നിവയിൽ സഹായിക്കാം."
        }
    };

    let type = "default";

    if (question.includes("hello") || question.includes("hi") ||
        question.includes("నమస్కారం")) {
        type = "hello";
    }
    else if (
    question.includes("cannot login") ||
    question.includes("can't login") ||
    question.includes("login not working") ||
    question.includes("registration not working") ||
    question.includes("search button not working") ||
    question.includes("page not loading") ||
    question.includes("something went wrong") ||
    question.includes("error")
) {
    type = "troubleshoot";
}
    else if (question.includes("register")) {
        type = "register";
    }
    else if (question.includes("login")) {
        type = "login";
    }
    else if (
    question.includes("how do i search") ||
    question.includes("search by city") ||
    question.includes("no results") ||
    question.includes("search help") ||
    question.includes("how to search") ||
    question.includes("nearby hospitals")
) {
    type = "searchHelp";
}
else if (question.includes("search")) {
    type = "search";
}
else if (
    question.includes("how do i submit medical reports") ||
    question.includes("upload medical reports") ||
    question.includes("what type of reports") ||
    question.includes("report not uploading") ||
    question.includes("real patient reports") ||
    question.includes("are my reports secure")
) {
    type = "reportHelp";
}
    else if (question.includes("report")) {
        type = "report";
    }
    else if (question.includes("availability") || question.includes("organ")) {
        type = "organ";
    }
    else if (question.includes("dashboard")) {
        type = "dashboard";
    }
    else if (
    question.includes("how does organconnect work") ||
    question.includes("how organconnect works")
) {
    type = "how";
}
else if (
    question.includes("add organ") ||
    question.includes("add availability")
) {
    type = "add";
}
else if (
    question.includes("update profile") ||
    question.includes("hospital profile")
) {
    type = "profile";
}
else if (
    question.includes("what languages") ||
    question.includes("supported languages") ||
    question.includes("which languages")
) {
    type = "languages";
}
else if (
    question.includes("is organconnect free") ||
    question.includes("is it free")
) {
    type = "free";
}
else if (
    question.includes("navigate") ||
    question.includes("where can i find") ||
    question.includes("which page") ||
    question.includes("dashboard help")
) {
    type = "navigate";
}
else if (
    question.includes("contact support") ||
    question.includes("need help") ||
    question.includes("contact") ||
    question.includes("support")
) {
    type = "support";
}
else if (
    question.includes("real hospitals") ||
    question.includes("connected to hospitals") ||
    question.includes("live data") ||
    question.includes("real availability") ||
    question.includes("real hospital network") ||
    question.includes("is this real")
) {
    type = "demo";
}
  
const reply = replies[language]?.[type] || replies.en[type];

const typingDiv = document.createElement("div");
typingDiv.className = "bot-message typing";
typingDiv.textContent = "OrganConnect AI is typing...";
chatBox.appendChild(typingDiv);

chatBox.scrollTop = chatBox.scrollHeight;

setTimeout(function() {

    typingDiv.textContent = reply;
    typingDiv.classList.remove("typing");

    if ("speechSynthesis" in window) {

        const speech = new SpeechSynthesisUtterance(reply);

        const voiceLanguages = {
            en: "en-IN",
            te: "te-IN",
            hi: "hi-IN",
            ta: "ta-IN",
            kn: "kn-IN",
            ml: "ml-IN"
        };

        speech.lang = voiceLanguages[language] || "en-IN";

        const avatar = document.querySelector(".ai-avatar");

        if (avatar) {
            avatar.classList.add("speaking");
        }

        speech.onend = function() {
            if (avatar) {
                avatar.classList.remove("speaking");
            }
        };

        speech.onerror = function() {
            if (avatar) {
                avatar.classList.remove("speaking");
            }
        };

        window.speechSynthesis.speak(speech);
    }

    chatBox.scrollTop = chatBox.scrollHeight;

}, 800);

input.value = "";
chatBox.scrollTop = chatBox.scrollHeight;

}



   
function startListening() {
    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Speech recognition is not supported in this browser.");
        return;
    }

    const recognition = new SpeechRecognition();

    const avatar = document.querySelector(".ai-avatar");

    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = function() {
        console.log("Microphone started listening!");

        if (avatar) {
            avatar.classList.add("listening");
        }
    };

    recognition.onresult = function(event) {
        const message = event.results[0][0].transcript;

        document.getElementById("userMessage").value = message;

        sendMessage();
    };

    recognition.onerror = function(event) {
        console.log("Microphone error:", event.error);
        alert("Microphone error: " + event.error);
    };

    recognition.onend = function() {
        console.log("Microphone stopped listening.");

        if (avatar) {
            avatar.classList.remove("listening");
        }
    };

    recognition.start();
}

const translations = {
    en: {
        Home: "Home",
        About: "About",
        Features: "Features",
        Contact: "Contact",
        heading: "Connecting Hospitals. Supporting Lives.",
        description: "OrganConnect helps verified hospitals share organ availability information and coordinate through one platform.",
        aboutTitle: "About OrganConnect",
        aboutDescription: "Our platform aims to reduce communication gaps between hospitals by providing a centralized system for organ availability information and hospital coordination.",
        featuresTitle: "Our Features",
hospitalNetwork: "Hospital Network",
hospitalNetworkDesc: "Connect verified hospitals.",
organSearch: "Organ Search",
organSearchDesc: "Explore availability information.",
medicalReports: "Medical Reports",
medicalReportsDesc: "Securely share reports with doctors.",
aiAssistant: "AI Assistant",
aiAssistantDesc: "Get help using the platform.",
footerDescription: "Connecting hospitals through technology.",
copyright: "© 2026 OrganConnect",loginTitle: "Hospital Login",
welcomeBack: "Welcome back to OrganConnect",
hospitalEmail: "Hospital Email",
password: "Password",
loginButton: "Login",
notRegistered: "Not registered?",
registerHospital: "Register Hospital",
emailPlaceholder: "Enter hospital email",
passwordPlaceholder: "Enter password",
registerTitle: "Register Hospital",
joinNetwork: "Join the OrganConnect hospital network",
hospitalName: "Hospital Name",
hospitalNamePlaceholder: "Enter hospital name",
contactNumber: "Contact Number",
contactPlaceholder: "Enter contact number",
hospitalAddress: "Hospital Address",
addressPlaceholder: "Enter hospital address",
createPassword: "Create Password",
createPasswordPlaceholder: "Create password",
registerButton: "Register Hospital",
alreadyRegistered: "Already registered?",
loginHere: "Login here",
loginNav: "Login",
registerNav: "Register",
searchTitle: "Find Organ Availability",
searchDescription: "Search availability information shared by hospitals.",
selectOrgan: "Select Organ",
chooseOrgan: "Choose an organ",
kidney: "Kidney",
liver: "Liver",
heart: "Heart",
lungs: "Lungs",
pancreas: "Pancreas",
enterCity: "Enter City",
cityPlaceholder: "Enter city name",
searchButton: "Search",
searchNotice: "Availability information is for coordination only. Final medical suitability and organ allocation must be determined by authorized transplant professionals through official systems.",
organSearchNav: "Organ Search",
logout: "Logout",
dashboardTitle: "Hospital Dashboard",
dashboardWelcome: "Welcome to your OrganConnect workspace.",
organAvailability: "Organ Availability",
manageAvailability: "Manage organ availability information.",
addAvailability: "Add Availability",
searchOrgans: "Search Organs",
exploreAvailability: "Explore availability shared by hospitals.",
searchNow: "Search Now",
hospitalProfile: "Hospital Profile",
manageProfile: "View and manage hospital information.",
viewProfile: "View Profile",
submitReports: "Submit reports for authorized medical review.",
uploadReports: "Upload Reports",
dashboardNav: "Dashboard",
availabilityDescription: "Submit organ availability information",
chooseBloodGroup: "Choose blood group",
bloodGroup: "Blood Group",
hospitalCity: "Hospital City",
availabilityStatus: "Availability Status",
chooseStatus: "Choose status",
availableCoordination: "Available for coordination",
underReview: "Under review",
unavailable: "Unavailable",
submitInformation: "Submit Information",
backDashboard: "Back to Dashboard",
profileTitle: "Hospital Profile",
profileHospitalName: "Hospital Name:",
profileEmail: "Email:",
profileCity: "City:",
accountStatus: "Account Status:",
demoNotVerified: "Demo Account - Not Verified",
reportDescription: "Upload reports for authorized medical review",
referenceId: "Reference ID",
referencePlaceholder: "Enter fictional reference ID",
selectReportType: "Select Report Type",
chooseReport: "Choose report type",
bloodTest: "Blood Test",
medicalAssessment: "Medical Assessment",
organEvaluation: "Organ Evaluation",
otherReport: "Other",
uploadSampleReport: "Upload Sample Report",
submitReport: "Submit Report",
demoReportNotice: "Demo only: Use fictional sample reports. Do not upload real patient records.",
assistantTitle: "OrganConnect AI Assistant",
assistantDescription: "Your guide to using OrganConnect",
assistantWelcome: "Hello! Welcome to OrganConnect. How can I help you today?",
assistantPlaceholder: "Type or speak your question...",
sendButton: "Send",
speakButton: "🎤 Speak"
    },
        
    te: {
        Home: "హోమ్",
        About: "మా గురించి",
        Features: "ప్రత్యేకతలు",
        Contact: "సంప్రదించండి",
        heading: "ఆసుపత్రులను కలుపుతూ. ప్రాణాలకు తోడ్పడుతూ.",
        description: "ధృవీకరించబడిన ఆసుపత్రులు అవయవాల లభ్యత సమాచారాన్ని పంచుకోవడానికి OrganConnect సహాయపడుతుంది.",
   aboutTitle: "OrganConnect గురించి",
aboutDescription: "అవయవాల లభ్యత సమాచారం మరియు ఆసుపత్రుల సమన్వయం కోసం ఒకే వేదికను అందించడం ద్వారా ఆసుపత్రుల మధ్య సమాచార అంతరాలను తగ్గించడం మా లక్ష్యం.",
featuresTitle: "మా ప్రత్యేకతలు",
hospitalNetwork: "ఆసుపత్రుల నెట్‌వర్క్",
hospitalNetworkDesc: "ధృవీకరించబడిన ఆసుపత్రులను అనుసంధానించండి.",
organSearch: "అవయవాల శోధన",
organSearchDesc: "అవయవాల లభ్యత సమాచారాన్ని చూడండి.",
medicalReports: "వైద్య నివేదికలు",
medicalReportsDesc: "వైద్యులతో నివేదికలను సురక్షితంగా పంచుకోండి.",
aiAssistant: "AI సహాయకుడు",
aiAssistantDesc: "ఈ ప్లాట్‌ఫారమ్‌ను ఉపయోగించడంలో సహాయం పొందండి.",
footerDescription: "సాంకేతికత ద్వారా ఆసుపత్రులను అనుసంధానించడం.",
copyright: "© 2026 OrganConnect",
loginTitle: "ఆసుపత్రి లాగిన్",
welcomeBack: "OrganConnect కు తిరిగి స్వాగతం",
hospitalEmail: "ఆసుపత్రి ఇమెయిల్",
password: "పాస్‌వర్డ్",
loginButton: "లాగిన్",
notRegistered: "ఇంకా నమోదు చేసుకోలేదా?",
registerHospital: "ఆసుపత్రిని నమోదు చేయండి",
emailPlaceholder: "ఆసుపత్రి ఇమెయిల్ నమోదు చేయండి",
passwordPlaceholder: "పాస్‌వర్డ్ నమోదు చేయండి",
registerTitle: "ఆసుపత్రిని నమోదు చేయండి",
joinNetwork: "OrganConnect ఆసుపత్రుల నెట్‌వర్క్‌లో చేరండి",
hospitalName: "ఆసుపత్రి పేరు",
hospitalNamePlaceholder: "ఆసుపత్రి పేరు నమోదు చేయండి",
contactNumber: "సంప్రదింపు నంబర్",
contactPlaceholder: "సంప్రదింపు నంబర్ నమోదు చేయండి",
hospitalAddress: "ఆసుపత్రి చిరునామా",
addressPlaceholder: "ఆసుపత్రి చిరునామా నమోదు చేయండి",
createPassword: "పాస్‌వర్డ్ సృష్టించండి",
createPasswordPlaceholder: "పాస్‌వర్డ్ సృష్టించండి",
registerButton: "ఆసుపత్రిని నమోదు చేయండి",
alreadyRegistered: "ఇప్పటికే నమోదు చేసుకున్నారా?",
loginHere: "ఇక్కడ లాగిన్ అవ్వండి",
loginNav: "లాగిన్",
registerNav: "నమోదు",
searchTitle: "అవయవాల లభ్యతను కనుగొనండి",
searchDescription: "ఆసుపత్రులు పంచుకున్న అవయవాల లభ్యత సమాచారాన్ని వెతకండి.",
selectOrgan: "అవయవాన్ని ఎంచుకోండి",
chooseOrgan: "ఒక అవయవాన్ని ఎంచుకోండి",
kidney: "మూత్రపిండం",
liver: "కాలేయం",
heart: "గుండె",
lungs: "ఊపిరితిత్తులు",
pancreas: "క్లోమం",
enterCity: "నగరాన్ని నమోదు చేయండి",
cityPlaceholder: "నగరం పేరు నమోదు చేయండి",
searchButton: "వెతకండి",
searchNotice: "లభ్యత సమాచారం సమన్వయం కోసం మాత్రమే. తుది వైద్య అనుకూలత మరియు అవయవ కేటాయింపును అధికారిక వ్యవస్థల ద్వారా అధికారం కలిగిన మార్పిడి వైద్య నిపుణులు మాత్రమే నిర్ణయించాలి.",
organSearchNav: "అవయవాల శోధన",
logout: "లాగ్ అవుట్",
dashboardTitle: "ఆసుపత్రి డాష్‌బోర్డ్",
dashboardWelcome: "మీ OrganConnect కార్యస్థలానికి స్వాగతం.",
organAvailability: "అవయవాల లభ్యత",
manageAvailability: "అవయవాల లభ్యత సమాచారాన్ని నిర్వహించండి.",
addAvailability: "లభ్యతను జోడించండి",
searchOrgans: "అవయవాలను వెతకండి",
exploreAvailability: "ఆసుపత్రులు పంచుకున్న లభ్యతను చూడండి.",
searchNow: "ఇప్పుడే వెతకండి",
hospitalProfile: "ఆసుపత్రి ప్రొఫైల్",
manageProfile: "ఆసుపత్రి సమాచారాన్ని చూడండి మరియు నిర్వహించండి.",
viewProfile: "ప్రొఫైల్ చూడండి",
submitReports: "అధికారిక వైద్య సమీక్ష కోసం నివేదికలను సమర్పించండి.",
uploadReports: "నివేదికలను అప్‌లోడ్ చేయండి",
dashboardNav: "డాష్‌బోర్డ్",
availabilityDescription: "అవయవాల లభ్యత సమాచారాన్ని సమర్పించండి",
chooseBloodGroup: "రక్త వర్గాన్ని ఎంచుకోండి",
bloodGroup: "రక్త వర్గం",
hospitalCity: "ఆసుపత్రి నగరం",
availabilityStatus: "లభ్యత స్థితి",
chooseStatus: "స్థితిని ఎంచుకోండి",
availableCoordination: "సమన్వయానికి అందుబాటులో ఉంది",
underReview: "పరిశీలనలో ఉంది",
unavailable: "అందుబాటులో లేదు",
submitInformation: "సమాచారాన్ని సమర్పించండి",
backDashboard: "డాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి",
profileTitle: "ఆసుపత్రి ప్రొఫైల్",
profileHospitalName: "ఆసుపత్రి పేరు:",
profileEmail: "ఇమెయిల్:",
profileCity: "నగరం:",
accountStatus: "ఖాతా స్థితి:",
demoNotVerified: "డెమో ఖాతా - ధృవీకరించబడలేదు",
reportDescription: "అధికారిక వైద్య సమీక్ష కోసం నివేదికలను అప్‌లోడ్ చేయండి",
referenceId: "రిఫరెన్స్ ఐడి",
referencePlaceholder: "కల్పిత రిఫరెన్స్ ఐడిని నమోదు చేయండి",
selectReportType: "నివేదిక రకాన్ని ఎంచుకోండి",
chooseReport: "నివేదిక రకాన్ని ఎంచుకోండి",
bloodTest: "రక్త పరీక్ష",
medicalAssessment: "వైద్య అంచనా",
organEvaluation: "అవయవ మూల్యాంకనం",
otherReport: "ఇతర",
uploadSampleReport: "నమూనా నివేదికను అప్‌లోడ్ చేయండి",
submitReport: "నివేదికను సమర్పించండి",
demoReportNotice: "డెమో కోసం మాత్రమే: కల్పిత నమూనా నివేదికలను ఉపయోగించండి. నిజమైన రోగుల రికార్డులను అప్‌లోడ్ చేయవద్దు.",
assistantTitle: "OrganConnect AI సహాయకుడు",
assistantDescription: "OrganConnect ఉపయోగించడానికి మీకు సహాయపడే మార్గదర్శి",
assistantWelcome: "హలో! OrganConnect కు స్వాగతం. ఈరోజు నేను మీకు ఎలా సహాయపడగలను?",
assistantPlaceholder: "మీ ప్రశ్నను టైప్ చేయండి లేదా మాట్లాడండి...",
sendButton: "పంపండి",
speakButton: "🎤 మాట్లాడండి"
    },

    hi: {
        Home: "होम",
        About: "हमारे बारे में",
        Features: "विशेषताएँ",
        Contact: "संपर्क करें",
        heading: "अस्पतालों को जोड़ना। जीवन बचाने में सहयोग करना।",
        description: "OrganConnect सत्यापित अस्पतालों को अंगों की उपलब्धता की जानकारी साझा करने में मदद करता है।",
        aboutTitle: "OrganConnect के बारे में",
aboutDescription: "हमारा प्लेटफ़ॉर्म अंगों की उपलब्धता की जानकारी और अस्पतालों के बीच समन्वय के लिए एक केंद्रीकृत प्रणाली प्रदान करके संचार की समस्याओं को कम करना चाहता है।",
featuresTitle: "हमारी विशेषताएँ",
hospitalNetwork: "अस्पताल नेटवर्क",
hospitalNetworkDesc: "सत्यापित अस्पतालों को जोड़ें।",
organSearch: "अंग खोज",
organSearchDesc: "अंगों की उपलब्धता की जानकारी देखें।",
medicalReports: "चिकित्सा रिपोर्ट",
medicalReportsDesc: "डॉक्टरों के साथ रिपोर्ट सुरक्षित रूप से साझा करें।",
aiAssistant: "AI सहायक",
aiAssistantDesc: "इस प्लेटफ़ॉर्म का उपयोग करने में सहायता प्राप्त करें।",
footerDescription: "तकनीक के माध्यम से अस्पतालों को जोड़ना।",
copyright: "© 2026 OrganConnect",
loginTitle: "अस्पताल लॉगिन",
welcomeBack: "OrganConnect में आपका फिर से स्वागत है",
hospitalEmail: "अस्पताल का ईमेल",
password: "पासवर्ड",
loginButton: "लॉगिन",
notRegistered: "अभी तक पंजीकरण नहीं किया?",
registerHospital: "अस्पताल पंजीकृत करें",
emailPlaceholder: "अस्पताल का ईमेल दर्ज करें",
passwordPlaceholder: "पासवर्ड दर्ज करें",
registerTitle: "अस्पताल पंजीकरण",
joinNetwork: "OrganConnect अस्पताल नेटवर्क से जुड़ें",
hospitalName: "अस्पताल का नाम",
hospitalNamePlaceholder: "अस्पताल का नाम दर्ज करें",
contactNumber: "संपर्क नंबर",
contactPlaceholder: "संपर्क नंबर दर्ज करें",
hospitalAddress: "अस्पताल का पता",
addressPlaceholder: "अस्पताल का पता दर्ज करें",
createPassword: "पासवर्ड बनाएँ",
createPasswordPlaceholder: "पासवर्ड बनाएँ",
registerButton: "अस्पताल पंजीकृत करें",
alreadyRegistered: "पहले से पंजीकृत हैं?",
loginHere: "यहाँ लॉगिन करें",
loginNav: "लॉगिन",
registerNav: "पंजीकरण",
searchTitle: "अंगों की उपलब्धता खोजें",
searchDescription: "अस्पतालों द्वारा साझा की गई उपलब्धता की जानकारी खोजें।",
selectOrgan: "अंग चुनें",
chooseOrgan: "एक अंग चुनें",
kidney: "गुर्दा",
liver: "यकृत",
heart: "हृदय",
lungs: "फेफड़े",
pancreas: "अग्न्याशय",
enterCity: "शहर दर्ज करें",
cityPlaceholder: "शहर का नाम दर्ज करें",
searchButton: "खोजें",
searchNotice: "उपलब्धता की जानकारी केवल समन्वय के लिए है। अंतिम चिकित्सा उपयुक्तता और अंग आवंटन का निर्णय आधिकारिक प्रणालियों के माध्यम से अधिकृत प्रत्यारोपण विशेषज्ञों द्वारा किया जाना चाहिए।",
organSearchNav: "अंग खोज",
logout: "लॉग आउट",
dashboardTitle: "अस्पताल डैशबोर्ड",
dashboardWelcome: "आपके OrganConnect कार्यक्षेत्र में आपका स्वागत है।",
organAvailability: "अंगों की उपलब्धता",
manageAvailability: "अंगों की उपलब्धता की जानकारी प्रबंधित करें।",
addAvailability: "उपलब्धता जोड़ें",
searchOrgans: "अंग खोजें",
exploreAvailability: "अस्पतालों द्वारा साझा की गई उपलब्धता देखें।",
searchNow: "अभी खोजें",
hospitalProfile: "अस्पताल प्रोफ़ाइल",
manageProfile: "अस्पताल की जानकारी देखें और प्रबंधित करें।",
viewProfile: "प्रोफ़ाइल देखें",
submitReports: "अधिकृत चिकित्सा समीक्षा के लिए रिपोर्ट जमा करें।",
uploadReports: "रिपोर्ट अपलोड करें",
dashboardNav: "डैशबोर्ड",
availabilityDescription: "अंगों की उपलब्धता की जानकारी जमा करें",
chooseBloodGroup: "रक्त समूह चुनें",
bloodGroup: "रक्त समूह",
hospitalCity: "अस्पताल का शहर",
availabilityStatus: "उपलब्धता की स्थिति",
chooseStatus: "स्थिति चुनें",
availableCoordination: "समन्वय के लिए उपलब्ध",
underReview: "समीक्षाधीन",
unavailable: "उपलब्ध नहीं",
submitInformation: "जानकारी जमा करें",
backDashboard: "डैशबोर्ड पर वापस जाएँ",
profileTitle: "अस्पताल प्रोफ़ाइल",
profileHospitalName: "अस्पताल का नाम:",
profileEmail: "ईमेल:",
profileCity: "शहर:",
accountStatus: "खाते की स्थिति:",
demoNotVerified: "डेमो खाता - सत्यापित नहीं",
reportDescription: "अधिकृत चिकित्सा समीक्षा के लिए रिपोर्ट अपलोड करें",
referenceId: "संदर्भ आईडी",
referencePlaceholder: "काल्पनिक संदर्भ आईडी दर्ज करें",
selectReportType: "रिपोर्ट का प्रकार चुनें",
chooseReport: "रिपोर्ट का प्रकार चुनें",
bloodTest: "रक्त परीक्षण",
medicalAssessment: "चिकित्सा मूल्यांकन",
organEvaluation: "अंग मूल्यांकन",
otherReport: "अन्य",
uploadSampleReport: "नमूना रिपोर्ट अपलोड करें",
submitReport: "रिपोर्ट जमा करें",
demoReportNotice: "केवल डेमो के लिए: काल्पनिक रिपोर्ट इस्तेमाल करें। वास्तविक मरीजों के रिकॉर्ड अपलोड न करें।",
assistantTitle: "OrganConnect AI सहायक",
assistantDescription: "OrganConnect का उपयोग करने में आपका मार्गदर्शक",
assistantWelcome: "नमस्ते! OrganConnect में आपका स्वागत है। आज मैं आपकी कैसे मदद कर सकता हूँ?",
assistantPlaceholder: "अपना प्रश्न लिखें या बोलें...",
sendButton: "भेजें",
speakButton: "🎤 बोलें"
    },

    ta: {
        Home: "முகப்பு",
        About: "எங்களைப் பற்றி",
        Features: "அம்சங்கள்",
        Contact: "தொடர்பு",
        heading: "மருத்துவமனைகளை இணைத்து. உயிர்களுக்கு ஆதரவளித்து.",
        description: "உறுதிப்படுத்தப்பட்ட மருத்துவமனைகள் உறுப்பு கிடைக்கும் தகவல்களைப் பகிர OrganConnect உதவுகிறது.",
        aboutTitle: "OrganConnect பற்றி",
aboutDescription: "உறுப்பு கிடைக்கும் தகவல்கள் மற்றும் மருத்துவமனைகளுக்கு இடையிலான ஒருங்கிணைப்புக்கான ஒரே தளத்தை வழங்குவதன் மூலம் தகவல் தொடர்பு இடைவெளிகளைக் குறைப்பதே எங்கள் நோக்கம்.",
featuresTitle: "எங்கள் அம்சங்கள்",
hospitalNetwork: "மருத்துவமனை வலையமைப்பு",
hospitalNetworkDesc: "சரிபார்க்கப்பட்ட மருத்துவமனைகளை இணைக்கவும்.",
organSearch: "உறுப்பு தேடல்",
organSearchDesc: "உறுப்பு கிடைக்கும் தகவல்களைப் பார்க்கவும்.",
medicalReports: "மருத்துவ அறிக்கைகள்",
medicalReportsDesc: "மருத்துவர்களுடன் அறிக்கைகளைப் பாதுகாப்பாகப் பகிரவும்.",
aiAssistant: "AI உதவியாளர்",
aiAssistantDesc: "இந்த தளத்தைப் பயன்படுத்த உதவி பெறவும்.",
footerDescription: "தொழில்நுட்பத்தின் மூலம் மருத்துவமனைகளை இணைத்தல்.",
copyright: "© 2026 OrganConnect",
loginTitle: "மருத்துவமனை உள்நுழைவு",
welcomeBack: "OrganConnect-க்கு மீண்டும் வரவேற்கிறோம்",
hospitalEmail: "மருத்துவமனை மின்னஞ்சல்",
password: "கடவுச்சொல்",
loginButton: "உள்நுழைய",
notRegistered: "இன்னும் பதிவு செய்யவில்லையா?",
registerHospital: "மருத்துவமனையைப் பதிவு செய்யவும்",
emailPlaceholder: "மருத்துவமனை மின்னஞ்சலை உள்ளிடவும்",
passwordPlaceholder: "கடவுச்சொல்லை உள்ளிடவும்",
registerTitle: "மருத்துவமனையைப் பதிவு செய்யவும்",
joinNetwork: "OrganConnect மருத்துவமனை வலையமைப்பில் இணையுங்கள்",
hospitalName: "மருத்துவமனை பெயர்",
hospitalNamePlaceholder: "மருத்துவமனை பெயரை உள்ளிடவும்",
contactNumber: "தொடர்பு எண்",
contactPlaceholder: "தொடர்பு எண்ணை உள்ளிடவும்",
hospitalAddress: "மருத்துவமனை முகவரி",
addressPlaceholder: "மருத்துவமனை முகவரியை உள்ளிடவும்",
createPassword: "கடவுச்சொல்லை உருவாக்கவும்",
createPasswordPlaceholder: "கடவுச்சொல்லை உருவாக்கவும்",
registerButton: "மருத்துவமனையைப் பதிவு செய்யவும்",
alreadyRegistered: "ஏற்கனவே பதிவு செய்துள்ளீர்களா?",
loginHere: "இங்கே உள்நுழையவும்",
loginNav: "உள்நுழைய",
registerNav: "பதிவு",
searchTitle: "உறுப்பு கிடைக்கும் தகவலைக் கண்டறியவும்",
searchDescription: "மருத்துவமனைகள் பகிர்ந்துள்ள கிடைக்கும் தகவல்களைத் தேடவும்.",
selectOrgan: "உறுப்பைத் தேர்ந்தெடுக்கவும்",
chooseOrgan: "ஒரு உறுப்பைத் தேர்ந்தெடுக்கவும்",
kidney: "சிறுநீரகம்",
liver: "கல்லீரல்",
heart: "இதயம்",
lungs: "நுரையீரல்",
pancreas: "கணையம்",
enterCity: "நகரத்தை உள்ளிடவும்",
cityPlaceholder: "நகரத்தின் பெயரை உள்ளிடவும்",
searchButton: "தேடவும்",
searchNotice: "கிடைக்கும் தகவல்கள் ஒருங்கிணைப்புக்காக மட்டுமே. இறுதி மருத்துவப் பொருத்தம் மற்றும் உறுப்பு ஒதுக்கீட்டை அதிகாரப்பூர்வ அமைப்புகள் மூலம் அங்கீகரிக்கப்பட்ட மாற்று அறுவை சிகிச்சை நிபுணர்கள் தீர்மானிக்க வேண்டும்.",
organSearchNav: "உறுப்பு தேடல்",
logout: "வெளியேறு",
dashboardTitle: "மருத்துவமனை டாஷ்போர்டு",
dashboardWelcome: "உங்கள் OrganConnect பணியிடத்திற்கு வரவேற்கிறோம்.",
organAvailability: "உறுப்பு கிடைக்கும் நிலை",
manageAvailability: "உறுப்பு கிடைக்கும் தகவல்களை நிர்வகிக்கவும்.",
addAvailability: "கிடைக்கும் தகவலைச் சேர்க்கவும்",
searchOrgans: "உறுப்புகளைத் தேடுங்கள்",
exploreAvailability: "மருத்துவமனைகள் பகிர்ந்த தகவல்களைப் பார்க்கவும்.",
searchNow: "இப்போது தேடுங்கள்",
hospitalProfile: "மருத்துவமனை சுயவிவரம்",
manageProfile: "மருத்துவமனைத் தகவல்களைப் பார்க்கவும் நிர்வகிக்கவும்.",
viewProfile: "சுயவிவரத்தைப் பார்க்கவும்",
submitReports: "அங்கீகரிக்கப்பட்ட மருத்துவ மதிப்பாய்வுக்காக அறிக்கைகளைச் சமர்ப்பிக்கவும்.",
uploadReports: "அறிக்கைகளைப் பதிவேற்றவும்",
dashboardNav: "டாஷ்போர்டு",
availabilityDescription: "உறுப்பு கிடைக்கும் தகவலைச் சமர்ப்பிக்கவும்",
chooseBloodGroup: "இரத்த வகையைத் தேர்ந்தெடுக்கவும்",
bloodGroup: "இரத்த வகை",
hospitalCity: "மருத்துவமனை நகரம்",
availabilityStatus: "கிடைக்கும் நிலை",
chooseStatus: "நிலையைத் தேர்ந்தெடுக்கவும்",
availableCoordination: "ஒருங்கிணைப்புக்கு கிடைக்கிறது",
underReview: "மதிப்பாய்வில் உள்ளது",
unavailable: "கிடைக்கவில்லை",
submitInformation: "தகவலைச் சமர்ப்பிக்கவும்",
backDashboard: "டாஷ்போர்டுக்குத் திரும்பவும்",
profileTitle: "மருத்துவமனை சுயவிவரம்",
profileHospitalName: "மருத்துவமனை பெயர்:",
profileEmail: "மின்னஞ்சல்:",
profileCity: "நகரம்:",
accountStatus: "கணக்கு நிலை:",
demoNotVerified: "டெமோ கணக்கு - சரிபார்க்கப்படவில்லை",
reportDescription: "அங்கீகரிக்கப்பட்ட மருத்துவ மதிப்பாய்வுக்காக அறிக்கைகளைப் பதிவேற்றவும்",
referenceId: "குறிப்பு எண்",
referencePlaceholder: "கற்பனையான குறிப்பு எண்ணை உள்ளிடவும்",
selectReportType: "அறிக்கை வகையைத் தேர்ந்தெடுக்கவும்",
chooseReport: "அறிக்கை வகையைத் தேர்ந்தெடுக்கவும்",
bloodTest: "இரத்தப் பரிசோதனை",
medicalAssessment: "மருத்துவ மதிப்பீடு",
organEvaluation: "உறுப்பு மதிப்பீடு",
otherReport: "மற்றவை",
uploadSampleReport: "மாதிரி அறிக்கையைப் பதிவேற்றவும்",
submitReport: "அறிக்கையைச் சமர்ப்பிக்கவும்",
demoReportNotice: "டெமோவிற்கு மட்டும்: கற்பனை மாதிரி அறிக்கைகளைப் பயன்படுத்தவும். உண்மையான நோயாளி பதிவுகளைப் பதிவேற்ற வேண்டாம்.",
assistantTitle: "OrganConnect AI உதவியாளர்",
assistantDescription: "OrganConnect பயன்படுத்துவதற்கான உங்கள் வழிகாட்டி",
assistantWelcome: "வணக்கம்! OrganConnect-க்கு வரவேற்கிறோம். இன்று நான் உங்களுக்கு எப்படி உதவலாம்?",
assistantPlaceholder: "உங்கள் கேள்வியைத் தட்டச்சு செய்யவும் அல்லது பேசவும்...",
sendButton: "அனுப்பு",
speakButton: "🎤 பேசவும்"
    },

    kn: {
        Home: "ಮುಖಪುಟ",
        About: "ನಮ್ಮ ಬಗ್ಗೆ",
        Features: "ವೈಶಿಷ್ಟ್ಯಗಳು",
        Contact: "ಸಂಪರ್ಕಿಸಿ",
        heading: "ಆಸ್ಪತ್ರೆಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ. ಜೀವಗಳಿಗೆ ನೆರವಾಗಿ.",
        description: "ಪರಿಶೀಲಿಸಲಾದ ಆಸ್ಪತ್ರೆಗಳು ಅಂಗಗಳ ಲಭ್ಯತೆಯ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಲು OrganConnect ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
        aboutTitle: "OrganConnect ಬಗ್ಗೆ",
aboutDescription: "ಅಂಗಗಳ ಲಭ್ಯತೆಯ ಮಾಹಿತಿ ಮತ್ತು ಆಸ್ಪತ್ರೆಗಳ ನಡುವಿನ ಸಮನ್ವಯಕ್ಕಾಗಿ ಒಂದೇ ವೇದಿಕೆಯನ್ನು ಒದಗಿಸುವ ಮೂಲಕ ಸಂವಹನದ ಅಂತರವನ್ನು ಕಡಿಮೆ ಮಾಡುವುದು ನಮ್ಮ ಉದ್ದೇಶ.",
featuresTitle: "ನಮ್ಮ ವೈಶಿಷ್ಟ್ಯಗಳು",
hospitalNetwork: "ಆಸ್ಪತ್ರೆಗಳ ಜಾಲ",
hospitalNetworkDesc: "ಪರಿಶೀಲಿಸಲಾದ ಆಸ್ಪತ್ರೆಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.",
organSearch: "ಅಂಗಗಳ ಹುಡುಕಾಟ",
organSearchDesc: "ಅಂಗಗಳ ಲಭ್ಯತೆಯ ಮಾಹಿತಿಯನ್ನು ವೀಕ್ಷಿಸಿ.",
medicalReports: "ವೈದ್ಯಕೀಯ ವರದಿಗಳು",
medicalReportsDesc: "ವೈದ್ಯರೊಂದಿಗೆ ವರದಿಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಹಂಚಿಕೊಳ್ಳಿ.",
aiAssistant: "AI ಸಹಾಯಕ",
aiAssistantDesc: "ಈ ವೇದಿಕೆಯನ್ನು ಬಳಸಲು ಸಹಾಯ ಪಡೆಯಿರಿ.",
footerDescription: "ತಂತ್ರಜ್ಞಾನದ ಮೂಲಕ ಆಸ್ಪತ್ರೆಗಳನ್ನು ಸಂಪರ್ಕಿಸುವುದು.",
copyright: "© 2026 OrganConnect",
loginTitle: "ಆಸ್ಪತ್ರೆ ಲಾಗಿನ್",
welcomeBack: "OrganConnect ಗೆ ಮತ್ತೆ ಸ್ವಾಗತ",
hospitalEmail: "ಆಸ್ಪತ್ರೆಯ ಇಮೇಲ್",
password: "ಪಾಸ್‌ವರ್ಡ್",
loginButton: "ಲಾಗಿನ್",
notRegistered: "ಇನ್ನೂ ನೋಂದಾಯಿಸಿಲ್ಲವೇ?",
registerHospital: "ಆಸ್ಪತ್ರೆಯನ್ನು ನೋಂದಾಯಿಸಿ",
emailPlaceholder: "ಆಸ್ಪತ್ರೆಯ ಇಮೇಲ್ ನಮೂದಿಸಿ",
passwordPlaceholder: "ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
registerTitle: "ಆಸ್ಪತ್ರೆಯನ್ನು ನೋಂದಾಯಿಸಿ",
joinNetwork: "OrganConnect ಆಸ್ಪತ್ರೆಗಳ ಜಾಲಕ್ಕೆ ಸೇರಿ",
hospitalName: "ಆಸ್ಪತ್ರೆಯ ಹೆಸರು",
hospitalNamePlaceholder: "ಆಸ್ಪತ್ರೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
contactNumber: "ಸಂಪರ್ಕ ಸಂಖ್ಯೆ",
contactPlaceholder: "ಸಂಪರ್ಕ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
hospitalAddress: "ಆಸ್ಪತ್ರೆಯ ವಿಳಾಸ",
addressPlaceholder: "ಆಸ್ಪತ್ರೆಯ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ",
createPassword: "ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",
createPasswordPlaceholder: "ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",
registerButton: "ಆಸ್ಪತ್ರೆಯನ್ನು ನೋಂದಾಯಿಸಿ",
alreadyRegistered: "ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಿದ್ದೀರಾ?",
loginHere: "ಇಲ್ಲಿ ಲಾಗಿನ್ ಮಾಡಿ",
loginNav: "ಲಾಗಿನ್",
registerNav: "ನೋಂದಣಿ",
searchTitle: "ಅಂಗಗಳ ಲಭ್ಯತೆಯನ್ನು ಹುಡುಕಿ",
searchDescription: "ಆಸ್ಪತ್ರೆಗಳು ಹಂಚಿಕೊಂಡಿರುವ ಲಭ್ಯತೆಯ ಮಾಹಿತಿಯನ್ನು ಹುಡುಕಿ.",
selectOrgan: "ಅಂಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
chooseOrgan: "ಒಂದು ಅಂಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
kidney: "ಮೂತ್ರಪಿಂಡ",
liver: "ಯಕೃತ್ತು",
heart: "ಹೃದಯ",
lungs: "ಶ್ವಾಸಕೋಶಗಳು",
pancreas: "ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ",
enterCity: "ನಗರವನ್ನು ನಮೂದಿಸಿ",
cityPlaceholder: "ನಗರದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
searchButton: "ಹುಡುಕಿ",
searchNotice: "ಲಭ್ಯತೆಯ ಮಾಹಿತಿಯು ಸಮನ್ವಯಕ್ಕಾಗಿ ಮಾತ್ರ. ಅಂತಿಮ ವೈದ್ಯಕೀಯ ಸೂಕ್ತತೆ ಮತ್ತು ಅಂಗ ಹಂಚಿಕೆಯನ್ನು ಅಧಿಕೃತ ವ್ಯವಸ್ಥೆಗಳ ಮೂಲಕ ಅಧಿಕೃತ ಕಸಿ ತಜ್ಞರು ನಿರ್ಧರಿಸಬೇಕು.",
organSearchNav: "ಅಂಗ ಹುಡುಕಾಟ",
logout: "ಲಾಗ್ ಔಟ್",
dashboardTitle: "ಆಸ್ಪತ್ರೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
dashboardWelcome: "ನಿಮ್ಮ OrganConnect ಕಾರ್ಯಸ್ಥಳಕ್ಕೆ ಸ್ವಾಗತ.",
organAvailability: "ಅಂಗಗಳ ಲಭ್ಯತೆ",
manageAvailability: "ಅಂಗಗಳ ಲಭ್ಯತೆಯ ಮಾಹಿತಿಯನ್ನು ನಿರ್ವಹಿಸಿ.",
addAvailability: "ಲಭ್ಯತೆಯನ್ನು ಸೇರಿಸಿ",
searchOrgans: "ಅಂಗಗಳನ್ನು ಹುಡುಕಿ",
exploreAvailability: "ಆಸ್ಪತ್ರೆಗಳು ಹಂಚಿಕೊಂಡ ಲಭ್ಯತೆಯ ಮಾಹಿತಿಯನ್ನು ವೀಕ್ಷಿಸಿ.",
searchNow: "ಈಗ ಹುಡುಕಿ",
hospitalProfile: "ಆಸ್ಪತ್ರೆಯ ಪ್ರೊಫೈಲ್",
manageProfile: "ಆಸ್ಪತ್ರೆಯ ಮಾಹಿತಿಯನ್ನು ವೀಕ್ಷಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ.",
viewProfile: "ಪ್ರೊಫೈಲ್ ವೀಕ್ಷಿಸಿ",
submitReports: "ಅಧಿಕೃತ ವೈದ್ಯಕೀಯ ಪರಿಶೀಲನೆಗಾಗಿ ವರದಿಗಳನ್ನು ಸಲ್ಲಿಸಿ.",
uploadReports: "ವರದಿಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
dashboardNav: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
availabilityDescription: "ಅಂಗಗಳ ಲಭ್ಯತೆಯ ಮಾಹಿತಿಯನ್ನು ಸಲ್ಲಿಸಿ",
chooseBloodGroup: "ರಕ್ತದ ಗುಂಪನ್ನು ಆಯ್ಕೆಮಾಡಿ",
bloodGroup: "ರಕ್ತದ ಗುಂಪು",
hospitalCity: "ಆಸ್ಪತ್ರೆಯ ನಗರ",
availabilityStatus: "ಲಭ್ಯತೆಯ ಸ್ಥಿತಿ",
chooseStatus: "ಸ್ಥಿತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
availableCoordination: "ಸಮನ್ವಯಕ್ಕೆ ಲಭ್ಯವಿದೆ",
underReview: "ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ",
unavailable: "ಲಭ್ಯವಿಲ್ಲ",
submitInformation: "ಮಾಹಿತಿಯನ್ನು ಸಲ್ಲಿಸಿ",
backDashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
profileTitle: "ಆಸ್ಪತ್ರೆಯ ಪ್ರೊಫೈಲ್",
profileHospitalName: "ಆಸ್ಪತ್ರೆಯ ಹೆಸರು:",
profileEmail: "ಇಮೇಲ್:",
profileCity: "ನಗರ:",
accountStatus: "ಖಾತೆಯ ಸ್ಥಿತಿ:",
demoNotVerified: "ಡೆಮೊ ಖಾತೆ - ಪರಿಶೀಲಿಸಲಾಗಿಲ್ಲ",
reportDescription: "ಅಧಿಕೃತ ವೈದ್ಯಕೀಯ ಪರಿಶೀಲನೆಗಾಗಿ ವರದಿಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
referenceId: "ಉಲ್ಲೇಖ ಐಡಿ",
referencePlaceholder: "ಕಾಲ್ಪನಿಕ ಉಲ್ಲೇಖ ಐಡಿಯನ್ನು ನಮೂದಿಸಿ",
selectReportType: "ವರದಿಯ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
chooseReport: "ವರದಿಯ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
bloodTest: "ರಕ್ತ ಪರೀಕ್ಷೆ",
medicalAssessment: "ವೈದ್ಯಕೀಯ ಮೌಲ್ಯಮಾಪನ",
organEvaluation: "ಅಂಗದ ಮೌಲ್ಯಮಾಪನ",
otherReport: "ಇತರೆ",
uploadSampleReport: "ಮಾದರಿ ವರದಿಯನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
submitReport: "ವರದಿಯನ್ನು ಸಲ್ಲಿಸಿ",
demoReportNotice: "ಡೆಮೊಗಾಗಿ ಮಾತ್ರ: ಕಾಲ್ಪನಿಕ ಮಾದರಿ ವರದಿಗಳನ್ನು ಬಳಸಿ. ನಿಜವಾದ ರೋಗಿಗಳ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ.",
assistantTitle: "OrganConnect AI ಸಹಾಯಕ",
assistantDescription: "OrganConnect ಬಳಸಲು ನಿಮಗೆ ಮಾರ್ಗದರ್ಶನ",
assistantWelcome: "ನಮಸ್ಕಾರ! OrganConnect ಗೆ ಸ್ವಾಗತ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
assistantPlaceholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಿ...",
sendButton: "ಕಳುಹಿಸಿ",
speakButton: "🎤 ಮಾತನಾಡಿ"
    },

    ml: {
        Home: "ഹോം",
        About: "ഞങ്ങളെക്കുറിച്ച്",
        Features: "സവിശേഷതകൾ",
        Contact: "ബന്ധപ്പെടുക",
        heading: "ആശുപത്രികളെ ബന്ധിപ്പിക്കുന്നു. ജീവന് പിന്തുണ നൽകുന്നു.",
        description: "അംഗീകൃത ആശുപത്രികൾക്ക് അവയവ ലഭ്യത വിവരങ്ങൾ പങ്കിടാൻ OrganConnect സഹായിക്കുന്നു.",
        aboutTitle: "OrganConnect-നെ കുറിച്ച്",
aboutDescription: "അവയവ ലഭ്യത വിവരങ്ങളും ആശുപത്രികൾ തമ്മിലുള്ള ഏകോപനവും ഒരൊറ്റ വേദിയിലൂടെ നൽകിക്കൊണ്ട് ആശയവിനിമയത്തിലെ വിടവുകൾ കുറയ്ക്കുകയാണ് ഞങ്ങളുടെ ലക്ഷ്യം.",
featuresTitle: "ഞങ്ങളുടെ സവിശേഷതകൾ",
hospitalNetwork: "ആശുപത്രി ശൃംഖല",
hospitalNetworkDesc: "പരിശോധിച്ച ആശുപത്രികളെ ബന്ധിപ്പിക്കുക.",
organSearch: "അവയവ തിരയൽ",
organSearchDesc: "അവയവ ലഭ്യത വിവരങ്ങൾ കാണുക.",
medicalReports: "മെഡിക്കൽ റിപ്പോർട്ടുകൾ",
medicalReportsDesc: "ഡോക്ടർമാരുമായി റിപ്പോർട്ടുകൾ സുരക്ഷിതമായി പങ്കിടുക.",
aiAssistant: "AI സഹായി",
aiAssistantDesc: "ഈ പ്ലാറ്റ്ഫോം ഉപയോഗിക്കാൻ സഹായം നേടുക.",
footerDescription: "സാങ്കേതികവിദ്യയിലൂടെ ആശുപത്രികളെ ബന്ധിപ്പിക്കുന്നു.",
copyright: "© 2026 OrganConnect",
loginTitle: "ആശുപത്രി ലോഗിൻ",
welcomeBack: "OrganConnect-ലേക്ക് വീണ്ടും സ്വാഗതം",
hospitalEmail: "ആശുപത്രിയുടെ ഇമെയിൽ",
password: "പാസ്‌വേഡ്",
loginButton: "ലോഗിൻ",
notRegistered: "ഇതുവരെ രജിസ്റ്റർ ചെയ്തിട്ടില്ലേ?",
registerHospital: "ആശുപത്രി രജിസ്റ്റർ ചെയ്യുക",
emailPlaceholder: "ആശുപത്രിയുടെ ഇമെയിൽ നൽകുക",
passwordPlaceholder: "പാസ്‌വേഡ് നൽകുക",
registerTitle: "ആശുപത്രി രജിസ്റ്റർ ചെയ്യുക",
joinNetwork: "OrganConnect ആശുപത്രി ശൃംഖലയിൽ ചേരുക",
hospitalName: "ആശുപത്രിയുടെ പേര്",
hospitalNamePlaceholder: "ആശുപത്രിയുടെ പേര് നൽകുക",
contactNumber: "ബന്ധപ്പെടാനുള്ള നമ്പർ",
contactPlaceholder: "ബന്ധപ്പെടാനുള്ള നമ്പർ നൽകുക",
hospitalAddress: "ആശുപത്രിയുടെ വിലാസം",
addressPlaceholder: "ആശുപത്രിയുടെ വിലാസം നൽകുക",
createPassword: "പാസ്‌വേഡ് സൃഷ്ടിക്കുക",
createPasswordPlaceholder: "പാസ്‌വേഡ് സൃഷ്ടിക്കുക",
registerButton: "ആശുപത്രി രജിസ്റ്റർ ചെയ്യുക",
alreadyRegistered: "ഇതിനകം രജിസ്റ്റർ ചെയ്തിട്ടുണ്ടോ?",
loginHere: "ഇവിടെ ലോഗിൻ ചെയ്യുക",
loginNav: "ലോഗിൻ",
registerNav: "രജിസ്റ്റർ",
searchTitle: "അവയവ ലഭ്യത കണ്ടെത്തുക",
searchDescription: "ആശുപത്രികൾ പങ്കിട്ട ലഭ്യത വിവരങ്ങൾ തിരയുക.",
selectOrgan: "അവയവം തിരഞ്ഞെടുക്കുക",
chooseOrgan: "ഒരു അവയവം തിരഞ്ഞെടുക്കുക",
kidney: "വൃക്ക",
liver: "കരൾ",
heart: "ഹൃദയം",
lungs: "ശ്വാസകോശങ്ങൾ",
pancreas: "അഗ്ന്യാശയം",
enterCity: "നഗരം നൽകുക",
cityPlaceholder: "നഗരത്തിന്റെ പേര് നൽകുക",
searchButton: "തിരയുക",
searchNotice: "ലഭ്യതാ വിവരങ്ങൾ ഏകോപനത്തിനായി മാത്രമാണ്. അന്തിമ മെഡിക്കൽ അനുയോജ്യതയും അവയവ വിതരണവും ഔദ്യോഗിക സംവിധാനങ്ങളിലൂടെ അംഗീകൃത ട്രാൻസ്‌പ്ലാന്റ് വിദഗ്ധർ തീരുമാനിക്കണം.",
organSearchNav: "അവയവ തിരയൽ",
logout: "ലോഗ് ഔട്ട്",
dashboardTitle: "ആശുപത്രി ഡാഷ്ബോർഡ്",
dashboardWelcome: "നിങ്ങളുടെ OrganConnect പ്രവർത്തനമേഖലയിലേക്ക് സ്വാഗതം.",
organAvailability: "അവയവങ്ങളുടെ ലഭ്യത",
manageAvailability: "അവയവങ്ങളുടെ ലഭ്യതാ വിവരങ്ങൾ നിയന്ത്രിക്കുക.",
addAvailability: "ലഭ്യത ചേർക്കുക",
searchOrgans: "അവയവങ്ങൾ തിരയുക",
exploreAvailability: "ആശുപത്രികൾ പങ്കിട്ട ലഭ്യതാ വിവരങ്ങൾ കാണുക.",
searchNow: "ഇപ്പോൾ തിരയുക",
hospitalProfile: "ആശുപത്രി പ്രൊഫൈൽ",
manageProfile: "ആശുപത്രി വിവരങ്ങൾ കാണുകയും നിയന്ത്രിക്കുകയും ചെയ്യുക.",
viewProfile: "പ്രൊഫൈൽ കാണുക",
submitReports: "അംഗീകൃത മെഡിക്കൽ പരിശോധനയ്ക്കായി റിപ്പോർട്ടുകൾ സമർപ്പിക്കുക.",
uploadReports: "റിപ്പോർട്ടുകൾ അപ്‌ലോഡ് ചെയ്യുക",
dashboardNav: "ഡാഷ്ബോർഡ്",
availabilityDescription: "അവയവ ലഭ്യതാ വിവരങ്ങൾ സമർപ്പിക്കുക",
chooseBloodGroup: "രക്തഗ്രൂപ്പ് തിരഞ്ഞെടുക്കുക",
bloodGroup: "രക്തഗ്രൂപ്പ്",
hospitalCity: "ആശുപത്രിയുടെ നഗരം",
availabilityStatus: "ലഭ്യതയുടെ നില",
chooseStatus: "നില തിരഞ്ഞെടുക്കുക",
availableCoordination: "ഏകോപനത്തിനായി ലഭ്യമാണ്",
underReview: "പരിശോധനയിലാണ്",
unavailable: "ലഭ്യമല്ല",
submitInformation: "വിവരങ്ങൾ സമർപ്പിക്കുക",
backDashboard: "ഡാഷ്ബോർഡിലേക്ക് മടങ്ങുക",
profileTitle: "ആശുപത്രി പ്രൊഫൈൽ",
profileHospitalName: "ആശുപത്രിയുടെ പേര്:",
profileEmail: "ഇമെയിൽ:",
profileCity: "നഗരം:",
accountStatus: "അക്കൗണ്ട് നില:",
demoNotVerified: "ഡെമോ അക്കൗണ്ട് - സ്ഥിരീകരിച്ചിട്ടില്ല",
reportDescription: "അംഗീകൃത മെഡിക്കൽ പരിശോധനയ്ക്കായി റിപ്പോർട്ടുകൾ അപ്‌ലോഡ് ചെയ്യുക",
referenceId: "റഫറൻസ് ഐഡി",
referencePlaceholder: "സാങ്കൽപ്പിക റഫറൻസ് ഐഡി നൽകുക",
selectReportType: "റിപ്പോർട്ട് തരം തിരഞ്ഞെടുക്കുക",
chooseReport: "റിപ്പോർട്ട് തരം തിരഞ്ഞെടുക്കുക",
bloodTest: "രക്തപരിശോധന",
medicalAssessment: "മെഡിക്കൽ വിലയിരുത്തൽ",
organEvaluation: "അവയവ വിലയിരുത്തൽ",
otherReport: "മറ്റുള്ളവ",
uploadSampleReport: "മാതൃകാ റിപ്പോർട്ട് അപ്‌ലോഡ് ചെയ്യുക",
submitReport: "റിപ്പോർട്ട് സമർപ്പിക്കുക",
demoReportNotice: "ഡെമോയ്ക്ക് മാത്രം: സാങ്കൽപ്പിക റിപ്പോർട്ടുകൾ ഉപയോഗിക്കുക. യഥാർത്ഥ രോഗികളുടെ രേഖകൾ അപ്‌ലോഡ് ചെയ്യരുത്.",
assistantTitle: "OrganConnect AI ಸಹಾಯಕ",
assistantDescription: "OrganConnect ಬಳಸಲು ನಿಮಗೆ ಮಾರ್ಗದರ್ಶನ",
assistantWelcome: "ನಮಸ್ಕಾರ! OrganConnect ಗೆ ಸ್ವಾಗತ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
assistantPlaceholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಿ...",
sendButton: "ಕಳುಹಿಸಿ",
speakButton: "🎤 ಮಾತನಾಡಿ"
    }
};

function changeLanguage(language) {

    const selectedLanguage = translations[language] ? language : "en";

    localStorage.setItem("organConnectLanguage", selectedLanguage);

    const dictionary = translations[selectedLanguage];

    document.querySelectorAll("nav a, [data-translate]").forEach(element => {
        const key = element.dataset.translate;

        if (key && dictionary[key]) {
            element.textContent = dictionary[key];
        }
    });

    document.querySelectorAll("[data-translate-placeholder]").forEach(element => {
        const key = element.dataset.translatePlaceholder;

        if (dictionary[key]) {
            element.placeholder = dictionary[key];
        }
    });

    document.querySelectorAll("[data-translate-title]").forEach(element => {
        const key = element.dataset.translateTitle;

        if (dictionary[key]) {
            element.title = dictionary[key];
        }
    });

}

window.addEventListener("DOMContentLoaded", function() {

    const savedLanguage =
        localStorage.getItem("organConnectLanguage") || "en";

    const languageSelector =
        document.getElementById("languageSelector");

    if (languageSelector) {
        languageSelector.value = savedLanguage;
    }

    changeLanguage(savedLanguage);

});

function askFAQ(question) {
    document.getElementById("userMessage").value = question;
    sendMessage();
}

// Hospital Registration Demo

document.addEventListener("DOMContentLoaded", function() {

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function(event) {

            event.preventDefault();

            alert("Demo registration completed successfully! Please login.");

            window.location.href = "login.html";

        });

    }

});
// Hospital Login Demo

document.addEventListener("DOMContentLoaded", function() {

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function(event) {

            event.preventDefault();

            alert("Login successful! Welcome to OrganConnect.");

            window.location.href = "dashboard.html";

        });
    }

});

// Open and close AI popup
function openAIChat() {
    document.getElementById("aiChatPopup").style.display = "block";
}

function closeAIChat() {
    document.getElementById("aiChatPopup").style.display = "none";
}
function sendDashboardMessage() {
    sendMessage("dashboardUserMessage", "dashboardChatBox");
}