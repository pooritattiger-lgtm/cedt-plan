/* เดือน 4 */
MD[4] = {
math:{
 title:"เดือน 4 คณิต: ตรีโกณมิติ 1 วงกลมหนึ่งหน่วยและอัตราส่วนตรีโกณ",
 intro:"ตรีโกณมิติเป็นบทใหญ่ที่ใช้ต่อในเวกเตอร์ จำนวนเชิงซ้อน และฟิสิกส์ เดือนนี้ปูพื้นให้หาค่ามุมได้ทุกมุมโดยไม่ต้องท่องตาราง เดือนหน้าค่อยเรียนเอกลักษณ์และกฎ sin/cos",
 lessons:[
 ["4.1","อัตราส่วนตรีโกณในสามเหลี่ยมมุมฉาก",`<div class="formula"><div>sin θ = ข้าม / ฉาก      cos θ = ชิด / ฉาก      tan θ = ข้าม / ชิด</div><div>cosec θ = 1/sin θ      sec θ = 1/cos θ      cot θ = 1/tan θ</div></div>
 <div class="scroll"><table><thead><tr><th>มุม</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr></thead><tbody>
 <tr><td><b>sin</b></td><td>0</td><td>1/2</td><td>√2/2</td><td>√3/2</td><td>1</td></tr>
 <tr><td><b>cos</b></td><td>1</td><td>√3/2</td><td>√2/2</td><td>1/2</td><td>0</td></tr>
 <tr><td><b>tan</b></td><td>0</td><td>1/√3</td><td>1</td><td>√3</td><td>ไม่นิยาม</td></tr></tbody></table></div>
 <ul style="margin-top:12px"><li>สามเหลี่ยม 30°–60°–90° ด้านเป็นอัตราส่วน 1 : √3 : 2 · สามเหลี่ยม 45°–45°–90° เป็น 1 : 1 : √2</li>
 <li><b>มุมเงย</b> มองขึ้นจากแนวราบ · <b>มุมก้ม</b> มองลงจากแนวราบ</li></ul>
 <p class="tip"><b>จำตาราง sin:</b> เขียน √0/2, √1/2, √2/2, √3/2, √4/2 ได้ sin 0°–90° ครบ ส่วน cos คือเรียงกลับหลัง</p>`],
 ["4.2","วงกลมหนึ่งหน่วยและเรเดียน",`<p>วงกลมรัศมี 1 หน่วย หมุนมุม θ ทวนเข็มนาฬิกาจากแกน x จุดที่ได้คือ (cos θ, sin θ) จึงหาค่าได้ทุกมุม</p>
 <div class="formula"><div>π เรเดียน = 180°      1 รอบ = 2π</div><div>sin²θ + cos²θ = 1</div></div>
 <ul><li><b>เครื่องหมายแต่ละจตุภาค:</b> Q1 บวกทุกตัว · Q2 sin บวก · Q3 tan บวก · Q4 cos บวก</li>
 <li><b>มุมอ้างอิง:</b> หาค่าของมุมแหลมที่ทำกับแกน x แล้วใส่เครื่องหมายตามจตุภาค เช่น sin 150° = +sin 30° = 1/2 · cos 150° = −cos 30°</li>
 <li><b>มุมลบ:</b> sin(−θ) = −sin θ · cos(−θ) = cos θ</li>
 <li>มุมที่ต่างกัน 360° (2π) มีค่าตรีโกณเท่ากัน</li></ul>
 <p class="tip"><b>ทางลัด:</b> มุม 120°, 135°, 150° อ้างอิงกับ 60°, 45°, 30° · มุม 210°, 225°, 240° ลบ 180° · มุม 300°, 315°, 330° ใช้ 360° ลบ</p>`],
 ["4.3","กราฟฟังก์ชันตรีโกณ",`<ul><li>y = sin x และ y = cos x มีเรนจ์ [−1, 1] และคาบ 2π</li>
 <li>y = tan x มีคาบ π และไม่นิยามที่ x = π/2 + nπ</li>
 <li>y = a sin bx มีแอมพลิจูด |a| และคาบ 2π/|b| เช่น y = 3 sin 2x แอมพลิจูด 3 คาบ π</li></ul>
 <p class="tip"><b>เคล็ดลับ:</b> วาดกราฟ sin ผ่านจุด 0, π/2, π, 3π/2, 2π ได้ค่า 0, 1, 0, −1, 0 เป็นคลื่น ส่วน cos เริ่มที่ 1</p>`]
 ],
 pass:9,
 ex:[
 ["สามเหลี่ยมมุมฉากมีด้านตรงข้ามมุม θ ยาว 3 และด้านประชิดยาว 4 จงหา sin θ, cos θ, tan θ","ด้านตรงข้ามมุมฉาก 5 · sin θ = 3/5 · cos θ = 4/5 · tan θ = 3/4"],
 ["จงหาค่า sin 30° + cos 60°","1/2 + 1/2 = 1"],
 ["จงหาค่า tan 45° + sin² 60°","1 + (√3/2)² = 1 + 3/4 = 7/4"],
 ["150° เท่ากับกี่เรเดียน","150 × π/180 = 5π/6"],
 ["3π/4 เรเดียนเท่ากับกี่องศา","3 × 180/4 = 135°"],
 ["จงหาค่า sin 120°","Q2 sin บวก มุมอ้างอิง 60° ได้ √3/2"],
 ["จงหาค่า cos 225°","Q3 cos ลบ มุมอ้างอิง 45° ได้ −√2/2"],
 ["จงหาค่า tan 300°","Q4 tan ลบ มุมอ้างอิง 60° ได้ −√3"],
 ["จงหาค่า sin(−30°)","−sin 30° = −1/2"],
 ["sin θ = 3/5 และ θ อยู่ในจตุภาคที่ 2 จงหา cos θ","cos²θ = 1 − 9/25 = 16/25 · Q2 cos ลบ ได้ −4/5"],
 ["ยืนห่างตึก 30 m มองยอดตึกเป็นมุมเงย 60° ตึกสูงเท่าไร (ไม่คิดความสูงคน)","tan 60° = h/30 ได้ h = 30√3 ≈ 52 m"],
 ["y = 3 sin 2x มีแอมพลิจูดและคาบเท่าใด","แอมพลิจูด 3 · คาบ 2π/2 = π"]
 ]
},
python:{
 title:"เดือน 4 Python: ฟังก์ชัน (def) และขอบเขตตัวแปร",
 intro:"ฟังก์ชันช่วยแบ่งโปรแกรมใหญ่เป็นชิ้นเล็กที่ตั้งชื่อได้ ทดสอบได้ และใช้ซ้ำได้ นี่คือทักษะที่แยกโค้ดมือใหม่ออกจากโค้ดที่อ่านง่าย",
 lessons:[
 ["4.1","สร้างฟังก์ชันด้วย def",code(`def greet(name):
    print("สวัสดี", name)

def area(w, h):
    return w * h          # ส่งค่ากลับ

def min_max(nums):
    return min(nums), max(nums)   # คืนหลายค่า (tuple)

def power(x, n=2):        # ค่าเริ่มต้นของพารามิเตอร์
    return x ** n

greet("ต้น")
a = area(3, 4)            # 12
lo, hi = min_max([4, 1, 9])
print(power(5), power(2, 10))   # 25 1024`)+
 `<p class="tip"><b>print กับ return ต่างกัน:</b> print แค่แสดงผลบนจอ ส่วน return ส่งค่ากลับไปให้โค้ดที่เรียกใช้ต่อได้ ฟังก์ชันที่ไม่มี return จะคืน None</p>`],
 ["4.2","ขอบเขตตัวแปร (scope)",code(`x = 10            # global

def f():
    x = 5         # local คนละตัวกับ x ข้างนอก
    print(x)      # 5

f()
print(x)          # 10

def add_bonus(score, bonus):
    return score + bonus     # ดีกว่า: รับค่าเป็นพารามิเตอร์ ส่งผลกลับ

score = add_bonus(70, 5)`)+
 `<ul><li>ตัวแปรที่สร้างในฟังก์ชันใช้ได้เฉพาะในฟังก์ชันนั้น</li><li>หลีกเลี่ยง <code>global</code> ให้ส่งค่าเข้าทางพารามิเตอร์และรับผลทาง return แทน</li></ul>`],
 ["4.3","แบ่งปัญหาและทดสอบฟังก์ชัน",code(`def is_prime(n):
    """คืน True ถ้า n เป็นจำนวนเฉพาะ"""
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True

# ทดสอบด้วย assert: ถ้าผิดจะ error ทันที
assert is_prime(2) and is_prime(13)
assert not is_prime(1) and not is_prime(15)

def factorial(n):          # ฟังก์ชันเรียกตัวเอง (recursion)
    return 1 if n <= 1 else n * factorial(n - 1)`)+
 `<p class="tip"><b>นิสัยที่ดี:</b> ฟังก์ชันหนึ่งทำงานเดียว ตั้งชื่อเป็นคำกริยาบอกหน้าที่ แล้วเขียน assert ทดสอบ 2–3 กรณีรวมกรณีขอบ เช่น 0, 1, ค่าลบ</p>`]
 ],
 pass:6,
 ex:[
 ["เขียนฟังก์ชัน area_rect(w, h) คืนพื้นที่สี่เหลี่ยมผืนผ้า",code(`def area_rect(w, h):
    return w * h

print(area_rect(3, 5))   # 15`)],
 ["เขียนฟังก์ชัน is_even(n) คืน True ถ้าเป็นเลขคู่",code(`def is_even(n):
    return n % 2 == 0`)],
 ["เขียนฟังก์ชัน max3(a, b, c) คืนค่ามากสุด โดยไม่ใช้ max",code(`def max3(a, b, c):
    m = a
    if b > m: m = b
    if c > m: m = c
    return m`)],
 ["ใช้ฟังก์ชัน is_prime แสดงจำนวนเฉพาะทั้งหมดตั้งแต่ 1 ถึง 50",code(`def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

print([n for n in range(1, 51) if is_prime(n)])`)],
 ["เขียนฟังก์ชัน count_vowels(s) คืนจำนวนสระภาษาอังกฤษในข้อความ",code(`def count_vowels(s):
    return sum(1 for ch in s.lower() if ch in "aeiou")`)],
 ["เขียนฟังก์ชัน gcd(a, b) หา ห.ร.ม. ด้วยวิธียุคลิด (ห้ามใช้ math.gcd)",code(`def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

print(gcd(48, 18))   # 6`)],
 ["เขียนฟังก์ชัน bmi(weight, height_cm) คืนค่า BMI และอีกฟังก์ชันคืนผล: ต่ำกว่า 18.5 ผอม · 18.5–22.9 ปกติ · 23 ขึ้นไป เกิน",code(`def bmi(weight, height_cm):
    h = height_cm / 100
    return weight / (h * h)

def bmi_label(b):
    if b < 18.5:
        return "ผอม"
    elif b < 23:
        return "ปกติ"
    return "เกิน"

b = bmi(55, 168)
print(round(b, 1), bmi_label(b))`)],
 ["เขียนฟังก์ชัน fib(n) คืน list ของเลขฟีโบนักชี n ตัวแรก เช่น fib(6) → [1, 1, 2, 3, 5, 8]",code(`def fib(n):
    seq = []
    a, b = 1, 1
    for _ in range(n):
        seq.append(a)
        a, b = b, a + b
    return seq`)]
 ],
 exNote:"เขียนต่างจากเฉลยได้ ถ้าลองหลายค่าแล้วผลถูกก็ใช้ได้",
 project:{t:"มินิโปรเจกต์: เครื่องคิดเกรดเฉลี่ย (GPA)",
  d:"รับจำนวนวิชา แล้วรับหน่วยกิตและเกรดของแต่ละวิชา (เช่น 1.5 3.5) คำนวณ GPA = ผลรวม(หน่วยกิต × เกรด) ÷ ผลรวมหน่วยกิต แยกเป็นฟังก์ชัน read_subjects() และ calc_gpa(subjects) แสดงผลทศนิยม 2 ตำแหน่ง ถ้าเกรดไม่อยู่ใน 0–4 ให้ถามใหม่",
  a:code(`def read_subjects():
    n = int(input("จำนวนวิชา: "))
    subjects = []
    for i in range(1, n + 1):
        while True:
            credit, grade = map(float, input(f"วิชา {i} หน่วยกิต เกรด: ").split())
            if 0 <= grade <= 4:
                break
            print("เกรดต้องอยู่ระหว่าง 0 ถึง 4")
        subjects.append((credit, grade))
    return subjects

def calc_gpa(subjects):
    total = sum(c * g for c, g in subjects)
    credits = sum(c for c, g in subjects)
    return total / credits if credits else 0

print(f"GPA = {calc_gpa(read_subjects()):.2f}")`)}
},
tpat3:{
 title:"เดือน 4 TPAT3: งาน พลังงาน และโมเมนตัม",
 intro:"สองเครื่องมือที่ทำให้โจทย์ยากกลายเป็นง่าย: กฎอนุรักษ์พลังงานใช้เมื่อสนใจความเร็วกับความสูง ส่วนกฎอนุรักษ์โมเมนตัมใช้กับการชนและการระเบิด ใช้ g = 10 m/s²",
 lessons:[
 ["4.1","งานและพลังงาน",`<div class="formula"><div>งาน W = F s cos θ   (หน่วยจูล J, θ คือมุมระหว่างแรงกับการกระจัด)</div><div>พลังงานจลน์ Eₖ = ½mv²      พลังงานศักย์โน้มถ่วง Eₚ = mgh</div><div>พลังงานศักย์สปริง Eₚ = ½kx²      กฎของฮุก F = kx</div><div>งานของแรงลัพธ์ = Eₖ ปลาย − Eₖ ต้น</div><div>กำลัง P = W/t = Fv   (หน่วยวัตต์ W)</div></div>
 <ul><li>แรงตั้งฉากกับการเคลื่อนที่ (เช่น แรงตั้งฉากจากพื้น) ไม่ทำงาน</li>
 <li><b>อนุรักษ์พลังงานกล:</b> ไม่มีแรงเสียดทาน Eₖ + Eₚ คงที่ · ปล่อยจากความสูง h ได้ v = √(2gh)</li>
 <li>มีแรงเสียดทาน: พลังงานกลที่หายไป = งานของแรงเสียดทาน = f × s</li></ul>
 <p class="tip"><b>เลือกเครื่องมือ:</b> โจทย์ถามความเร็วที่ความสูงต่างๆ โดยไม่ถามเวลา ใช้พลังงานเร็วกว่าสมการการเคลื่อนที่มาก</p>`],
 ["4.2","โมเมนตัมและการชน",`<div class="formula"><div>โมเมนตัม p = mv   (kg·m/s มีทิศเหมือนความเร็ว)</div><div>การดล FΔt = Δp = mv − mu</div><div>อนุรักษ์โมเมนตัม: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂</div><div>ชนแล้วติดกัน: v = (m₁u₁ + m₂u₂) / (m₁ + m₂)</div></div>
 <ul><li>ใช้ได้เมื่อไม่มีแรงภายนอกลัพธ์ เช่น การชนบนพื้นลื่น การระเบิด การยิงปืน</li>
 <li><b>ชนแบบยืดหยุ่น:</b> พลังงานจลน์คงที่ด้วย · <b>ชนแบบไม่ยืดหยุ่น:</b> พลังงานจลน์หายไปบางส่วน (ติดกันหายมากที่สุด)</li>
 <li><b>ระเบิดหรือแยกจากหยุดนิ่ง:</b> m₁v₁ = m₂v₂ ทิศตรงข้ามกัน</li></ul>
 <p class="tip"><b>กับดัก:</b> โมเมนตัมเป็นเวกเตอร์ ลูกบอลสะท้อนกลับต้องใส่ความเร็วเป็นลบ Δp = m(v − u) จึงมากกว่าการหยุดเฉยๆ</p>`]
 ],
 pass:7,
 ex:[
 ["ดึงกล่องด้วยแรง 20 N ขนานพื้นไปได้ 5 m งานของแรงนี้เท่าไร","W = 20 × 5 = 100 J"],
 ["แรง 10 N ทำมุม 60° กับแนวการเคลื่อนที่ ลากวัตถุไป 4 m งานเท่าไร","W = 10 × 4 × cos 60° = 20 J"],
 ["มวล 2 kg เคลื่อนที่ 3 m/s มีพลังงานจลน์เท่าไร","Eₖ = ½ × 2 × 3² = 9 J"],
 ["ยกมวล 5 kg ขึ้นสูง 2 m พลังงานศักย์เพิ่มขึ้นเท่าไร","Eₚ = 5 × 10 × 2 = 100 J"],
 ["ปล่อยวัตถุจากความสูง 20 m (ไม่คิดแรงต้านอากาศ) ความเร็วก่อนถึงพื้นเท่าไร","mgh = ½mv² ได้ v = √(2 × 10 × 20) = 20 m/s"],
 ["เครื่องยนต์ทำงาน 6000 J ใน 3 s กำลังเท่าไร","P = 6000/3 = 2000 W"],
 ["รถ 1000 kg วิ่ง 20 m/s มีโมเมนตัมเท่าไร","p = 1000 × 20 = 2 × 10⁴ kg·m/s"],
 ["ลูกบอล 0.5 kg วิ่ง 10 m/s กระทบกำแพงแล้วสะท้อนกลับ 10 m/s ใช้เวลาสัมผัส 0.1 s แรงเฉลี่ยจากกำแพงเท่าไร","Δp = 0.5 × (10 − (−10)) = 10 kg·m/s · F = 10/0.1 = 100 N"],
 ["รถ 2 kg วิ่ง 6 m/s ชนรถ 1 kg ที่จอดนิ่ง แล้วติดกันไป ความเร็วหลังชนเท่าไร และพลังงานจลน์หายไปเท่าไร","v = (2 × 6)/3 = 4 m/s · Eₖ ก่อน = 36 J หลัง = ½ × 3 × 16 = 24 J หายไป 12 J"],
 ["ปืน 4 kg ยิงกระสุน 0.02 kg ออกไปด้วยความเร็ว 400 m/s ปืนถอยหลังด้วยความเร็วเท่าไร","4v = 0.02 × 400 ได้ v = 2 m/s ทิศตรงข้ามกระสุน"]
 ]
},
tgat:{
 title:"เดือน 4 TGAT: Relative clauses บทสนทนา และการสรุปความ",
 intro:"Relative clauses ออกบ่อยทั้งข้อเติมคำและข้อหาที่ผิด ส่วนบทสนทนาเป็นพาร์ท speaking ของ TGAT1 ที่ทำคะแนนได้ง่ายถ้ารู้สำนวน และ TGAT2 เดือนนี้ฝึกสรุปความจากเงื่อนไข",
 lessons:[
 ["4.1","Relative clauses",`<div class="scroll"><table><thead><tr><th>คำ</th><th>ใช้แทน</th><th>ตัวอย่าง</th></tr></thead><tbody>
 <tr><td><b>who</b></td><td>คน (ประธาน)</td><td><i>The girl who won is my friend.</i></td></tr>
 <tr><td><b>whom</b></td><td>คน (กรรม)</td><td><i>The man whom you met is my uncle.</i></td></tr>
 <tr><td><b>which</b></td><td>สิ่งของ สัตว์</td><td><i>The phone which I bought is new.</i></td></tr>
 <tr><td><b>that</b></td><td>คนหรือของ</td><td><i>The book that I read was great.</i></td></tr>
 <tr><td><b>whose</b></td><td>ความเป็นเจ้าของ</td><td><i>The boy whose bike was stolen cried.</i></td></tr>
 <tr><td><b>where / when</b></td><td>สถานที่ / เวลา</td><td><i>the school where I study · the day when we met</i></td></tr></tbody></table></div>
 <ul style="margin-top:12px"><li>หลังเครื่องหมาย comma (ข้อมูลเสริม) ห้ามใช้ that เช่น <i>Bangkok, which is hot, …</i></li>
 <li>ลดรูปได้: <i>The man <u>standing</u> there</i> = who is standing · <i>The car <u>made</u> in Japan</i> = which was made</li></ul>
 <p class="tip"><b>เช็กเร็ว:</b> ดูคำนามข้างหน้าว่าเป็นคน ของ สถานที่ หรือเวลา แล้วดูว่าหลังช่องว่างมีประธานแล้วหรือยัง ถ้ายังไม่มีต้องใช้ who/which/that เป็นประธาน</p>`],
 ["4.2","บทสนทนา (TGAT1 Speaking)",`<div class="scroll"><table class="stack"><thead><tr><th>สถานการณ์</th><th>ประโยคตั้งต้น</th><th>คำตอบที่เหมาะ</th></tr></thead><tbody>
 <tr><td>ขอบคุณ</td><td><i>Thanks a lot.</i></td><td><i>You're welcome. / My pleasure. / No problem.</i></td></tr>
 <tr><td>ขอโทษ</td><td><i>Sorry I'm late.</i></td><td><i>That's all right. / Never mind.</i></td></tr>
 <tr><td>ขอร้อง</td><td><i>Could you help me?</i></td><td><i>Sure. / Of course. / I'm afraid I can't.</i></td></tr>
 <tr><td>เสนอ</td><td><i>Would you like some tea?</i></td><td><i>Yes, please. / No, thanks.</i></td></tr>
 <tr><td>ชวน แนะนำ</td><td><i>Why don't we… ? / How about… ?</i></td><td><i>Sounds good. / That's a good idea.</i></td></tr>
 <tr><td>ขออนุญาต</td><td><i>Do you mind if I… ?</i></td><td><i>Not at all. (= ได้เลย) / Go ahead.</i></td></tr></tbody></table></div>
 <p class="tip" style="margin-top:12px"><b>เทคนิค:</b> อ่านประโยคหลังช่องว่างก่อนเสมอ มันบอกว่าคำตอบต้องรับหรือปฏิเสธ และระวัง Do you mind…? ถ้าตอบ Yes แปลว่า “ไม่ได้”</p>`],
 ["4.3","การสรุปความจากเงื่อนไข (TGAT2)",`<ul><li>วาดแผนภาพเวนน์: “ทุก A เป็น B” วาดวง A อยู่ในวง B · “ไม่มี A เป็น B” วาดสองวงแยก · “บาง A เป็น B” วาดสองวงซ้อนกันบางส่วน</li>
 <li>ข้อสรุปที่ถูกต้องต้องจริง <b>ทุกกรณี</b> ที่วาดได้ ถ้าวาดแบบที่ข้อสรุปไม่จริงได้แม้แบบเดียว ถือว่าสรุปไม่ได้</li>
 <li>“บาง” ไม่ส่งต่อ: บาง A เป็น B และบาง B เป็น C สรุปเรื่อง A กับ C ไม่ได้</li></ul>
 <p class="tip"><b>กับดัก:</b> ข้อสรุปที่ฟังดูสมเหตุสมผลในชีวิตจริงแต่ไม่ได้มาจากข้อความ ให้ตอบตามข้อความเท่านั้น</p>`]
 ],
 pass:9,
 ex:[
 ["The girl ___ won the prize is my cousin.","who (คน เป็นประธานของ won)"],
 ["This is the book ___ I told you about.","which หรือ that"],
 ["The man ___ car was stolen called the police.","whose (รถของผู้ชาย)"],
 ["Bangkok, ___ is the capital of Thailand, is very hot.","which (มี comma จึงใช้ that ไม่ได้)"],
 ["I still remember the day ___ we first met.","when (เวลา)"],
 ["A: Thank you so much for your help.  B: ___ (You're welcome / Me too / Never mind)","You're welcome."],
 ["A: Do you mind if I open the window?  B: ___ It's really hot in here. (Yes, I do / Not at all / No, thanks)","Not at all. (แปลว่าไม่ว่าเลย เปิดได้)"],
 ["A: Why don't we go to the library after school?  B: ___ I need to borrow some books.","That's a good idea. / Sounds good."],
 ["A: I'm sorry I broke your pen.  B: ___ I have another one.","That's all right. / Never mind."],
 ["แมวทุกตัวเป็นสัตว์ และสัตว์บางชนิดบินได้ สรุปได้หรือไม่ว่า “แมวบางตัวบินได้”","สรุปไม่ได้ สัตว์ที่บินได้อาจไม่ใช่แมวเลย"],
 ["ไม่มีนักเรียนห้อง A คนใดเล่นกีตาร์ และต้นเล่นกีตาร์ สรุปได้ว่าอะไร","ต้นไม่ใช่นักเรียนห้อง A"],
 ["ทุกคนที่สอบผ่านได้อ่านหนังสือ และบางคนที่อ่านหนังสือไม่ได้นอนดึก ข้อใดสรุปได้แน่: (ก) บางคนที่สอบผ่านไม่ได้นอนดึก (ข) ทุกคนที่อ่านหนังสือสอบผ่าน (ค) ไม่มีข้อใดสรุปได้แน่","(ค) คนที่ไม่นอนดึกอาจเป็นคนอ่านหนังสือที่สอบไม่ผ่านทั้งหมด และ (ข) กลับทิศจากข้อความ"]
 ]
}
};
MC[4] = [["math","อ่านบท 4.1–4.3 และจำค่ามุม 0°–90° ได้"],["math","ทำแบบฝึก 12 ข้อ ถูกอย่างน้อย 9 ข้อ"],
 ["python","เขียนแบบฝึก 8 ข้อเป็นฟังก์ชันและทดสอบด้วย assert"],["python","มินิโปรเจกต์เครื่องคิด GPA เสร็จและเก็บไฟล์ไว้"],
 ["tpat3","ทำแบบฝึก 10 ข้อ ถูกอย่างน้อย 7 ข้อ"],
 ["tgat","จำสำนวนบทสนทนาในตารางบท 4.2 ได้"],["tgat","ทำแบบฝึก 12 ข้อ ถูกอย่างน้อย 9 ข้อ"]];
Object.assign(MV, {
 "math4-0":[["คณิต: ตรีโกณมิติ (ม.5) วิธีนับนิ้วหาค่ามุม","HK80khawYHY"],["วงกลมหนึ่งหน่วย เทคนิคการจำ","HIYHg-Kyjjc"]],
 "math4-1":[["สรุป ตรีโกณมิติ ม.5: วงกลมหนึ่งหน่วย องศา เรเดียน","FyX__CJ2v1w"],["ตรีโกณมิติ EP.2/8 วงกลมหนึ่งหน่วย การหาค่ามุมต่างๆ","41k1mROjWZc"]],
 "math4-2":[["ฟังก์ชันตรีโกณมิติ ม.5 EP.1 ฟังก์ชันไซน์และโคไซน์","TVHevk51Ptg"],["ตรีโกณมิติ วงกลมหนึ่งหน่วย ม.5 (เพลย์ลิสต์)","list=PLChxDsTTTsVQOICArvJnamsB8lvwAIVpt"]],
 "python4-0":[["สอนไพธอน: def function return","io1HsVd83k8"]],
 "python4-1":[["Python Functions: def, return, Parameters & Scope (ภาษาอังกฤษ)","9DBIqXh6dmk"]],
 "python4-2":[["เฉลยโจทย์ Python: สร้างฟังก์ชันหาผลรวมและค่าเฉลี่ยของลิสต์","hzaKyYwNRIY"]],
 "tpat34-0":[["ฟิสิกส์ ม.4 บทที่ 5 งานและพลังงาน (ครั้งที่ 1)","sj06lyp67F4"],["งานและพลังงาน ม.4 สรุปสูตร","-slnuC6D-gQ"]],
 "tpat34-1":[["สรุป โมเมนตัมและการชน: อนุรักษ์โมเมนตัม การชน","D7obrNoU8F8"],["ติวสรุปฟิสิกส์ ม.4 บทที่ 6 โมเมนตัมและการชน","SN8QBqJVqm4"]],
 "tgat4-0":[["Who, Which, That: Relative Clause Part 1 (ภาษาอังกฤษ)","yByCXhyEjt0"]],
 "tgat4-1":[["ตะลุยโจทย์เทคนิค Conversation TGAT1","AUI_iONZAy0"],["ทำข้อสอบ TGAT1 การสื่อสารภาษาอังกฤษ (OnDemand EP.1)","ekqoMgny8Ec"]],
 "tgat4-2":[["TGAT2 พาร์ตความสามารถทางเหตุผล ตะลุยโจทย์","QbjZ7wcEJVE"]]
});
