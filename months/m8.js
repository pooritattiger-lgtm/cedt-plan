/* เดือน 8 */
MD[8] = {
math:{
 title:"เดือน 8 คณิต: ลำดับและอนุกรม",
 intro:"บทที่ออกข้อสอบแน่นอนทุกปี และใช้คิดเรื่องดอกเบี้ย การผ่อน และความซับซ้อนของลูปในโปรแกรม เน้นแยกให้ออกว่าโจทย์เป็นเลขคณิตหรือเรขาคณิต",
 lessons:[
 ["8.1","ลำดับเลขคณิตและเรขาคณิต",`<div class="scroll"><table><thead><tr><th></th><th>เลขคณิต (บวกเพิ่มเท่ากัน)</th><th>เรขาคณิต (คูณเพิ่มเท่ากัน)</th></tr></thead><tbody>
 <tr><td><b>ตัวที่ n</b></td><td>aₙ = a₁ + (n − 1)d</td><td>aₙ = a₁rⁿ⁻¹</td></tr>
 <tr><td><b>ผลบวก n พจน์</b></td><td>Sₙ = n/2 (a₁ + aₙ) = n/2 [2a₁ + (n − 1)d]</td><td>Sₙ = a₁(1 − rⁿ)/(1 − r), r ≠ 1</td></tr>
 <tr><td><b>ตัวกลาง</b></td><td>b = (a + c)/2</td><td>b² = ac</td></tr></tbody></table></div>
 <ul style="margin-top:12px"><li>อนุกรมเรขาคณิตอนันต์ ถ้า |r| &lt; 1 ผลบวก S∞ = a₁/(1 − r) · ถ้า |r| ≥ 1 ไม่มีผลบวก (ลู่ออก)</li>
 <li>รู้ 2 พจน์ใดๆ ตั้งสมการสองตัวแปร (a₁ และ d หรือ r) แล้วแก้</li></ul>
 <p class="tip"><b>เทคนิค:</b> 0.333… = 3/10 + 3/100 + … = (3/10)/(1 − 1/10) = 1/3 ใช้แปลงทศนิยมซ้ำเป็นเศษส่วน</p>`],
 ["8.2","ลิมิตของลำดับ และสัญลักษณ์ผลรวม",`<ul><li><b>ลิมิตของลำดับ:</b> หารทั้งเศษและส่วนด้วย n กำลังสูงสุดของตัวส่วน เช่น (3n² + 1)/(2n² − n) → 3/2</li>
 <li>ถ้ากำลังเศษ &lt; ส่วน ได้ 0 · ถ้ากำลังเศษ &gt; ส่วน ลำดับลู่ออก</li>
 <li>rⁿ → 0 เมื่อ |r| &lt; 1</li></ul>
 <div class="formula"><div>Σ k (k = 1 ถึง n) = n(n + 1)/2</div><div>Σ k² = n(n + 1)(2n + 1)/6</div><div>Σ k³ = [n(n + 1)/2]²</div><div>Σ (a·f(k) + b) = a Σ f(k) + bn</div></div>
 <p class="tip"><b>เชื่อมโปรแกรม:</b> ลูปซ้อนที่รอบในวิ่ง i ครั้ง ทำงานรวม 1 + 2 + … + n = n(n + 1)/2 ครั้ง จึงเป็น O(n²) ตามที่เรียนเดือน 6</p>`],
 ["8.3","ดอกเบี้ยและค่างวด",`<div class="formula"><div>ดอกเบี้ยทบต้น: เงินรวม = P(1 + r)ⁿ</div><div>ฝากทุกงวดเท่ากัน A บาท n งวด: เงินรวม = A[(1 + r)ⁿ − 1]/r (อนุกรมเรขาคณิต)</div></div>
 <p class="tip"><b>ระวัง:</b> ถ้าดอกเบี้ย 12% ต่อปีคิดทบต้นรายเดือน ให้ใช้ r = 1% ต่อเดือน และ n = จำนวนเดือน</p>`]
 ],
 pass:9,
 ex:[
 ["ลำดับ 3, 7, 11, … จงหาพจน์ที่ 20","a₂₀ = 3 + 19 × 4 = 79"],
 ["จงหาผลบวก 3 + 7 + 11 + … + 79","20 พจน์: 20/2 × (3 + 79) = 820"],
 ["ลำดับเรขาคณิต 2, 6, 18, … จงหาพจน์ที่ 6","2 × 3⁵ = 486"],
 ["จงหาผลบวก 1 + 2 + 4 + … + 2⁹","(2¹⁰ − 1)/(2 − 1) = 1023"],
 ["จงหาผลบวก 8 + 4 + 2 + 1 + … (ไม่สิ้นสุด)","8/(1 − 1/2) = 16"],
 ["ลำดับเลขคณิตมี a₃ = 10 และ a₇ = 22 จงหา a₁ และ d","4d = 12 ได้ d = 3 · a₁ = 10 − 6 = 4"],
 ["จงเขียน 0.454545… เป็นเศษส่วน","(45/100)/(1 − 1/100) = 45/99 = 5/11"],
 ["จงหาลิมิตของ (2n² + 3)/(5n² − n)","2/5"],
 ["จงหาลิมิตของ (n + 1)/(n² + 1)","0 (กำลังเศษน้อยกว่าส่วน)"],
 ["จงหา Σ (2k + 1) เมื่อ k = 1 ถึง 10","2 × 55 + 10 = 120"],
 ["จงหา 1² + 2² + … + 10²","10 × 11 × 21 / 6 = 385"],
 ["ฝากเงิน 10,000 บาท ดอกเบี้ยทบต้น 5% ต่อปี 2 ปี ได้เงินรวมเท่าไร","10,000 × 1.05² = 11,025 บาท"]
 ]
},
python:{
 title:"เดือน 8 Python: โปรเจกต์ 1 เกมหรือแอปมีหน้าตา",
 intro:"ถึงเวลาทำผลงานชิ้นแรกที่คนอื่นเปิดเล่นได้ ใช้ทุกอย่างที่เรียนมา (ลูป ฟังก์ชัน dict ไฟล์ OOP) เลือก pygame ถ้าอยากทำเกม หรือ tkinter ถ้าอยากทำแอป ผลงานนี้จะเข้าพอร์ต TCAS ในเดือน 12",
 lessons:[
 ["8.1","tkinter: แอปมีปุ่มและช่องกรอก",code(`import tkinter as tk

def calc():
    try:
        w = float(ent_w.get()); h = float(ent_h.get()) / 100
        bmi = w / h ** 2
        lbl.config(text=f"BMI = {bmi:.1f}")
    except ValueError:
        lbl.config(text="กรอกตัวเลขให้ถูกต้อง")

root = tk.Tk()
root.title("คำนวณ BMI")
tk.Label(root, text="น้ำหนัก (kg)").grid(row=0, column=0)
ent_w = tk.Entry(root); ent_w.grid(row=0, column=1)
tk.Label(root, text="ส่วนสูง (cm)").grid(row=1, column=0)
ent_h = tk.Entry(root); ent_h.grid(row=1, column=1)
tk.Button(root, text="คำนวณ", command=calc).grid(row=2, column=0, columnspan=2)
lbl = tk.Label(root, text=""); lbl.grid(row=3, column=0, columnspan=2)
root.mainloop()`)+
 `<p class="tip"><b>หลักคิด:</b> GUI ทำงานแบบ “รอเหตุการณ์” โค้ดใน calc จะทำงานเมื่อกดปุ่มเท่านั้น tkinter มากับ Python อยู่แล้ว ไม่ต้องติดตั้งเพิ่ม</p>`],
 ["8.2","pygame: วงจรเกม (game loop)",code(`# ติดตั้งครั้งแรก: pip install pygame
import pygame, random
pygame.init()
screen = pygame.display.set_mode((480, 360))
clock = pygame.time.Clock()
player = pygame.Rect(220, 320, 40, 20)
coin = pygame.Rect(random.randint(0, 460), 0, 20, 20)
score = 0
font = pygame.font.SysFont(None, 32)

running = True
while running:
    for e in pygame.event.get():          # 1) รับเหตุการณ์
        if e.type == pygame.QUIT:
            running = False
    keys = pygame.key.get_pressed()       # 2) อัปเดตสถานะ
    if keys[pygame.K_LEFT]:  player.x -= 6
    if keys[pygame.K_RIGHT]: player.x += 6
    player.clamp_ip(screen.get_rect())
    coin.y += 4
    if coin.colliderect(player):
        score += 1
        coin.topleft = (random.randint(0, 460), 0)
    elif coin.y > 360:
        coin.topleft = (random.randint(0, 460), 0)
    screen.fill((250, 248, 240))          # 3) วาด
    pygame.draw.rect(screen, (47, 98, 208), player)
    pygame.draw.ellipse(screen, (230, 170, 20), coin)
    screen.blit(font.render(f"Score {score}", True, (30, 30, 30)), (10, 10))
    pygame.display.flip()
    clock.tick(60)                        # 60 เฟรมต่อวินาที
pygame.quit()`)+
 `<p class="tip"><b>ทุกเกมมี 3 ขั้นวนซ้ำ:</b> รับ input → อัปเดตตำแหน่งและกติกา → วาดใหม่ทั้งจอ ถ้าเข้าใจโค้ดนี้ ต่อยอดเป็นเกมอะไรก็ได้</p>`],
 ["8.3","วางแผนโปรเจกต์ให้เสร็จจริง",`<ol class="steps"><li><b>สัปดาห์ 1:</b> เลือกไอเดียเล็กพอทำเสร็จใน 4 สัปดาห์ เขียนรายการฟีเจอร์ “ต้องมี” ไม่เกิน 5 ข้อ</li>
 <li><b>สัปดาห์ 2:</b> ทำเวอร์ชันที่เล่นได้ แม้หน้าตายังไม่สวย</li>
 <li><b>สัปดาห์ 3:</b> เพิ่มคะแนนสูงสุดที่บันทึกลงไฟล์ (เดือน 5) และแยกโค้ดเป็น class (เดือน 7)</li>
 <li><b>สัปดาห์ 4:</b> ให้เพื่อน 2–3 คนลองใช้ จดปัญหา แก้ แล้วจับภาพหน้าจอไว้ทำพอร์ต</li></ol>
 <p class="tip"><b>ไอเดียที่เหมาะ:</b> เกมรับของตก · เกมงูกินผลไม้ · แอปทบทวนคำศัพท์ TGAT · แอปจับเวลาอ่านหนังสือแบบ Pomodoro · เครื่องคิดเกรดเฉลี่ย</p>`]
 ],
 pass:4,
 ex:[
 ["ลองรันโค้ด BMI แล้วเพิ่มบรรทัดบอกเกณฑ์ (ผอม ปกติ อ้วน) ใต้ผลลัพธ์",code(`        if bmi < 18.5: s = "ผอม"
        elif bmi < 23: s = "ปกติ"
        else: s = "น้ำหนักเกิน"
        lbl.config(text=f"BMI = {bmi:.1f} ({s})")`)],
 ["ในเกมรับเหรียญ ทำให้เหรียญตกเร็วขึ้นทุก 5 คะแนน",code(`speed = 4
# ในลูป
coin.y += speed
if coin.colliderect(player):
    score += 1
    if score % 5 == 0:
        speed += 1`)],
 ["เพิ่มชีวิต 3 ดวง ถ้าเหรียญตกพื้นให้ลดชีวิต หมดแล้วแสดง Game Over",code(`lives = 3
# ในลูป
elif coin.y > 360:
    lives -= 1
    coin.topleft = (random.randint(0, 460), 0)
    if lives == 0:
        running = False
# หลังลูป: แสดงข้อความ Game Over แล้ว pygame.time.wait(2000)`)],
 ["บันทึกคะแนนสูงสุดลงไฟล์ highscore.txt และโหลดตอนเริ่มเกม",code(`import os
def load_high():
    if os.path.exists("highscore.txt"):
        with open("highscore.txt") as f:
            return int(f.read() or 0)
    return 0

def save_high(s):
    with open("highscore.txt", "w") as f:
        f.write(str(s))

high = load_high()
# ตอนจบเกม
if score > high:
    save_high(score)`)],
 ["แยกผู้เล่นเป็น class Player ที่มี method move(keys) และ draw(screen)",code(`class Player:
    def __init__(self):
        self.rect = pygame.Rect(220, 320, 40, 20)
    def move(self, keys, area):
        if keys[pygame.K_LEFT]:  self.rect.x -= 6
        if keys[pygame.K_RIGHT]: self.rect.x += 6
        self.rect.clamp_ip(area)
    def draw(self, screen):
        pygame.draw.rect(screen, (47, 98, 208), self.rect)`)]
 ],
 exNote:"เป้าหมายเดือนนี้คือผลงานที่ใช้งานได้จริง ไม่ต้องเหมือนเฉลย",
 project:{t:"โปรเจกต์ 1 (เลือกหนึ่งอย่าง)",
  d:"ทำเกมหรือแอปของตัวเองให้เสร็จภายในเดือนนี้ ต้องมีอย่างน้อย: หน้าจอเริ่มหรือคำแนะนำวิธีใช้ · ระบบคะแนนหรือผลลัพธ์ · บันทึกข้อมูลลงไฟล์ · ใช้ class อย่างน้อย 1 ตัว · จับภาพหน้าจอ 2–3 ภาพ และเขียนสรุปสั้นๆ ว่าทำอะไร ยากตรงไหน แก้อย่างไร (ใช้ตอนสัมภาษณ์ได้)",
  a:`<p>ไม่มีเฉลยตายตัว ตรวจตัวเองด้วยคำถามนี้: ให้เพื่อนเปิดเล่นโดยไม่อธิบาย เพื่อนใช้เป็นภายใน 1 นาทีไหม · ปิดแล้วเปิดใหม่ คะแนนสูงสุดยังอยู่ไหม · กดปุ่มมั่วๆ หรือกรอกตัวอักษรแทนตัวเลข โปรแกรมพังไหม</p>`}
},
tpat3:{
 title:"เดือน 8 TPAT3: โมลและสารละลาย",
 intro:"การคำนวณเคมีที่ออกบ่อยที่สุด ทุกโจทย์วนรอบ “โมล” ถ้าแปลงทุกอย่างเป็นโมลได้ ก็ทำได้เกือบทุกข้อ",
 lessons:[
 ["8.1","โมลและปริมาณสารสัมพันธ์",`<div class="formula"><div>n (โมล) = มวล (g) / มวลโมเลกุล (g/mol)</div><div>n = จำนวนอนุภาค / 6.02 × 10²³</div><div>n = ปริมาตรแก๊สที่ STP (dm³) / 22.4</div></div>
 <ul><li>มวลโมเลกุล = ผลรวมมวลอะตอม เช่น H₂O = 2(1) + 16 = 18 · CO₂ = 12 + 2(16) = 44</li>
 <li><b>ดุลสมการก่อนเสมอ</b> ตัวเลขหน้าสาร = อัตราส่วนโมล เช่น 2H₂ + O₂ → 2H₂O ใช้ H₂ 2 โมลต่อ O₂ 1 โมล</li>
 <li><b>สารกำหนดปริมาณ:</b> สารที่หมดก่อน คำนวณผลิตภัณฑ์จากตัวนี้</li></ul>
 <p class="tip"><b>ลำดับคิด:</b> สิ่งที่โจทย์ให้ → แปลงเป็นโมล → ใช้อัตราส่วนจากสมการ → แปลงโมลเป็นสิ่งที่โจทย์ถาม</p>`],
 ["8.2","สารละลายและความเข้มข้น",`<div class="formula"><div>โมลาริตี M = โมลตัวละลาย / ปริมาตรสารละลาย (dm³ หรือ L)</div><div>ร้อยละโดยมวล = (มวลตัวละลาย / มวลสารละลาย) × 100</div><div>เจือจาง: M₁V₁ = M₂V₂</div><div>ผสมสารละลายชนิดเดียวกัน: M = (M₁V₁ + M₂V₂) / (V₁ + V₂)</div></div>
 <ul><li>ตัวทำละลายคือสารที่มีมากกว่า (มักเป็นน้ำ) · ตัวละลายคือสารที่มีน้อยกว่า</li>
 <li>สมบัติคอลลิเกทีฟ: ใส่ตัวละลายแล้ว <b>จุดเดือดสูงขึ้น</b> และ <b>จุดเยือกแข็งต่ำลง</b> (เหตุผลที่โรยเกลือละลายน้ำแข็งบนถนน)</li></ul>
 <p class="tip"><b>หน่วย:</b> ปริมาตรเป็น cm³ (mL) ต้องหาร 1000 ให้เป็น dm³ ก่อนใช้สูตร M</p>`]
 ],
 pass:7,
 ex:[
 ["น้ำ 36 g มีกี่โมล (H = 1, O = 16)","36/18 = 2 mol"],
 ["CO₂ 2 mol มีมวลกี่กรัม","2 × 44 = 88 g"],
 ["แก๊ส O₂ 11.2 dm³ ที่ STP มีกี่โมล","11.2/22.4 = 0.5 mol"],
 ["NaCl 0.5 mol มีกี่อนุภาค (หน่วยสูตร)","0.5 × 6.02 × 10²³ = 3.01 × 10²³"],
 ["2H₂ + O₂ → 2H₂O  ใช้ H₂ 4 mol ได้น้ำกี่กรัม","H₂ : H₂O = 2 : 2 ได้น้ำ 4 mol = 72 g"],
 ["N₂ + 3H₂ → 2NH₃  มี N₂ 2 mol และ H₂ 3 mol สารใดกำหนดปริมาณ และได้ NH₃ กี่โมล","N₂ 2 mol ต้องใช้ H₂ 6 mol แต่มี 3 → H₂ หมดก่อน · ได้ NH₃ = 3 × 2/3 = 2 mol"],
 ["NaOH 4 g (มวลโมเลกุล 40) ละลายน้ำจนได้ 500 cm³ ความเข้มข้นกี่ mol/dm³","0.1 mol / 0.5 dm³ = 0.2 M"],
 ["HCl 2 M ปริมาตร 50 cm³ เติมน้ำจนเป็น 200 cm³ ความเข้มข้นใหม่เท่าไร","2 × 50 = M₂ × 200 ได้ 0.5 M"],
 ["น้ำตาล 20 g ละลายในน้ำ 80 g เป็นร้อยละโดยมวลเท่าไร","20/100 × 100 = 20%"],
 ["ทำไมน้ำเกลือจึงเดือดที่อุณหภูมิสูงกว่า 100 °C","ตัวละลายที่ระเหยไม่ได้ทำให้ความดันไอของสารละลายลดลง ต้องใช้อุณหภูมิสูงขึ้นจึงจะเดือด (จุดเดือดสูงขึ้น)"]
 ]
},
tgat:{
 title:"เดือน 8 TGAT: ฝึกข้อสอบ TGAT1 เก่า 1 ชุด",
 intro:"เดือนนี้ไม่เพิ่มเนื้อหาใหม่ แต่ทำข้อสอบเต็มชุดจับเวลาเหมือนสอบจริง แล้ววิเคราะห์ว่าผิดพาร์ทไหน ใช้ผลนี้เลือกเรื่องที่ต้องทบทวนในเดือน 9–12",
 lessons:[
 ["8.1","หาข้อสอบเก่าและวิธีทำแบบจับเวลา",`<ul><li>ดูโครงสร้างและตัวอย่างข้อสอบล่าสุดที่ <b>mytcas.com</b> (หัวข้อ TGAT/TPAT) ก่อนเสมอ เพราะรูปแบบอาจเปลี่ยนแต่ละปี</li>
 <li>ข้อสอบเก่าที่ติวเตอร์ทำเฉลยไว้มีบน YouTube (ดูคลิปด้านล่าง) ทำเองให้เสร็จก่อน แล้วค่อยเปิดเฉลย</li>
 <li>TGAT1 ใช้เวลา 60 นาที จับเวลาจริง นั่งโต๊ะ ปิดมือถือ ไม่หยุดกลางคัน</li></ul>
 <ol class="steps"><li>ทำรอบแรกเร็วๆ ข้อไหนไม่แน่ใจให้ทำเครื่องหมายแล้วข้าม</li>
 <li>เหลือ 10 นาทีสุดท้าย กลับไปข้อที่ทำเครื่องหมาย และเดาข้อที่เหลือให้ครบ (ไม่มีติดลบ)</li>
 <li>ตรวจแล้วกรอกตาราง: พาร์ท · ถูกกี่ข้อ · ผิดเพราะไม่รู้ศัพท์ ไม่รู้ไวยากรณ์ อ่านไม่ทัน หรือสะเพร่า</li></ol>
 <p class="tip"><b>สำคัญกว่าคะแนน:</b> คือสาเหตุที่ผิด ถ้าผิดเพราะ “อ่านไม่ทัน” แก้ด้วยฝึกจับเวลา ถ้า “ไม่รู้ศัพท์” กลับไปทบทวนชุด 1–3</p>`],
 ["8.2","ชุดฝึกสั้นแนว TGAT1 (เขียนขึ้นเองเพื่อฝึก)",`<p>แบบฝึกด้านล่าง 12 ข้อเป็นข้อที่เขียนขึ้นเองตามแนวข้อสอบ <b>ไม่ใช่ข้อสอบจริง</b> ให้ทำใน 12 นาทีเพื่อวอร์มอัพ แล้วค่อยทำข้อสอบเก่าเต็มชุด</p>
 <p class="tip"><b>เกณฑ์:</b> ถ้าได้ 10 ข้อขึ้นไปใน 12 นาที ถือว่าพร้อมทำชุดเต็ม</p>`]
 ],
 pass:9,
 ex:[
 ["A: Excuse me, is this seat taken?  B: ___  (ก) No, go ahead. (ข) Yes, please sit. (ค) I'm sitting.","(ก) ว่าง เชิญนั่ง"],
 ["A: I'm sorry I'm late.  B: ___ The meeting hasn't started yet.  (ก) That's too bad. (ข) Never mind. (ค) You're welcome.","(ข)"],
 ["A: How long have you lived here?  B: ___  (ก) Since 2020. (ข) Two years ago. (ค) Next month.","(ก) present perfect คู่กับ since"],
 ["If I ___ more time, I would join the club. (have / had / will have)","had (conditional type 2)"],
 ["The report ___ by the team last week. (wrote / was written / has written)","was written"],
 ["The woman ___ car was stolen called the police. (who / whose / which)","whose"],
 ["___ being tired, she kept working. (Although / Despite / Because)","Despite"],
 ["The new policy is ___; every student must follow it. (optional / mandatory / ambiguous)","mandatory"],
 ["หาที่ผิด: <i>Neither the teacher nor the students was ready.</i>","was → were (neither…nor ผันตามคำนามที่ใกล้กริยา คือ students)"],
 ["<i>Notice:</i> “The library will close at 6 p.m. on Friday for maintenance. Books due on Friday may be returned on Monday without a fine.” What does the notice say?","ห้องสมุดปิดเร็ววันศุกร์เพื่อซ่อมบำรุง และคืนหนังสือที่ครบกำหนดวันศุกร์ในวันจันทร์ได้โดยไม่เสียค่าปรับ"],
 ["จากประกาศข้อ 10 นักเรียนที่คืนหนังสือ (ครบกำหนดศุกร์) ในวันจันทร์ต้องเสียค่าปรับหรือไม่","ไม่ต้อง (without a fine)"],
 ["<i>Passage:</i> “Although online learning offers flexibility, many students report feeling isolated. Schools are now adding live group sessions to help learners stay connected.” What is the writer's main point?","การเรียนออนไลน์ยืดหยุ่นแต่ทำให้รู้สึกโดดเดี่ยว โรงเรียนจึงเพิ่มกิจกรรมกลุ่มแบบสดเพื่อช่วยแก้"]
 ]
}
};
MC[8] = [["math","อ่านบท 8.1–8.3 และจำสูตรผลบวกทั้ง 2 แบบได้"],["math","ทำแบบฝึก 12 ข้อ ถูกอย่างน้อย 9 ข้อ"],
 ["python","โปรเจกต์ 1 เล่นหรือใช้งานได้ครบตามข้อกำหนด"],["python","จับภาพหน้าจอและเขียนสรุปโปรเจกต์ 5 บรรทัด"],
 ["tpat3","ทำแบบฝึก 10 ข้อ ถูกอย่างน้อย 7 ข้อ"],
 ["tgat","ทำชุดฝึกสั้น 12 ข้อใน 12 นาที"],["tgat","ทำข้อสอบ TGAT1 เก่าเต็มชุดจับเวลา และกรอกตารางวิเคราะห์จุดผิด"]];
Object.assign(MV, {
 "math8-0":[["ลำดับและอนุกรม EP1: ลำดับเลขคณิต/เรขาคณิต (พี่หมอแม็ค)","fFAWDaJ44gw"],["สรุป “ลำดับเลขคณิต” ใน 10 นาที","FaoDimeaM48"]],
 "math8-1":[["ลำดับและอนุกรม ม.6 (SmartMathPro เพลย์ลิสต์)","list=PLmxYBEigCE--xDWDaqXsjbrwdNiBDBE7Z"],["สรุปลำดับและอนุกรม","QZehAQpNc7w"]],
 "python8-0":[["หัดเขียน Python สร้างเกม ระดับรากหญ้า EP1 (ติดตั้ง Thonny และ module)","Lb5NHbrUAXA"]],
 "python8-1":[["Python PyGame: เขียนเกมด้วย Python EP.1","4jcW5yWKvUs"],["pygame 002 อธิบายโค้ดพื้นฐาน","OQ8sUgK6QTE"],["ลุงสอนเขียนเกมด้วย Python Basic PyGame EP.1","XhJ2YqH4OJk"]],
 "tpat38-0":[["“ปริมาณสารสัมพันธ์” เคมี รู้กันวันเดียว","C492zRTQ9rc"]],
 "tpat38-1":[["ความเข้มข้นของสารละลาย EP1 (บทที่ 5 สารละลาย)","j22R0ldf3o4"],["เคมี ม.4 บทที่ 5 สารละลาย (หลักสูตรใหม่)","hWiYDrbdkYE"]],
 "tgat8-0":[["ข้อสอบจริง TGAT ENG 65 พร้อมเฉลย (ครูพี่วัน)","IS8Iji5e5K8"],["Mock test TGAT1 พร้อมเฉลย 60 ข้อ (Pmooktutor)","h7k5Ez9OViA"]],
 "tgat8-1":[["ติวฟรี TGAT ครบทุกพาร์ท (เพลย์ลิสต์)","list=PLoOyp5APa0UREAGi8NgrRTGsvEMHfj_Sp"]]
});
