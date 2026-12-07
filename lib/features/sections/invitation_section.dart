import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:visibility_detector/visibility_detector.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';
import '../../core/constants/wedding_data.dart';
import '../../shared/widgets/section_header.dart';

class InvitationSection extends StatefulWidget {
  const InvitationSection({super.key});

  @override
  State<InvitationSection> createState() => _InvitationSectionState();
}

class _InvitationSectionState extends State<InvitationSection> {
  bool _visible = false;

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).size.width < 768;

    return Container(
      padding: EdgeInsets.symmetric(vertical: 80, horizontal: isMobile ? 20 : 60),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [AppColors.bgPrimary, AppColors.bgSecondary, AppColors.bgPrimary],
        ),
      ),
      child: Column(
        children: [
          const SectionHeader(
            punjabi: 'ਸੱਦਾ ਪੱਤਰ',
            title: 'Formal Invitation',
            subtitle: 'With love and blessings from both families.',
          ),
          const SizedBox(height: 48),
          VisibilityDetector(
            key: const Key('invitation-card'),
            onVisibilityChanged: (info) {
              if (info.visibleFraction > 0.2 && !_visible) {
                setState(() => _visible = true);
              }
            },
            child: AnimatedOpacity(
              duration: 900.ms,
              opacity: _visible ? 1 : 0,
              child: AnimatedScale(
                duration: 900.ms,
                scale: _visible ? 1 : 0.94,
                curve: Curves.easeOut,
                child: ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 680),
                  child: _InvitationCard(isMobile: isMobile),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _InvitationCard extends StatelessWidget {
  const _InvitationCard({required this.isMobile});
  final bool isMobile;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.95),
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: AppColors.gold.withValues(alpha: 0.35), width: 1.5),
        boxShadow: [
          BoxShadow(color: AppColors.gold.withValues(alpha: 0.15), blurRadius: 60, offset: const Offset(0, 20)),
        ],
      ),
      child: Column(
        children: [
          Container(
            height: 4,
            decoration: BoxDecoration(
              gradient: AppColors.goldGradient,
              borderRadius: const BorderRadius.vertical(top: Radius.circular(24)),
            ),
          ),
          Padding(
            padding: EdgeInsets.symmetric(horizontal: isMobile ? 24 : 48, vertical: 36),
            child: Column(
              children: [
                ShaderMask(
                  shaderCallback: (b) => AppColors.goldGradient.createShader(b),
                  child: const Text('ੴ', style: TextStyle(fontFamily: 'NotoSerifGurmukhi', fontSize: 48, color: Colors.white)),
                ),
                const SizedBox(height: 8),
                Text('ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ ਨਿਰਭਉ ਨਿਰਵੈਰੁ ਅਕਾਲ ਮੂਰਤਿ',
                    style: AppTextStyles.punjabi(size: 11, color: AppColors.textGold),
                    textAlign: TextAlign.center),
                const SizedBox(height: 24),

                _GoldDivider(),
                const SizedBox(height: 20),

                Text('Together with their families,', style: AppTextStyles.display(size: 14, style: FontStyle.italic, color: AppColors.textSecondary), textAlign: TextAlign.center),
                const SizedBox(height: 20),

                Row(
                  children: [
                    Expanded(child: _FamilyColumn(
                      side: 'Groom\'s Family',
                      parent1: WeddingConfig.groomFather,
                      parent2: WeddingConfig.groomMother,
                      grandParents: '${WeddingConfig.groomPatGrandFa}\n& ${WeddingConfig.groomPatGrandMo}',
                    )),
                    Column(children: [
                      ShaderMask(
                        shaderCallback: (b) => AppColors.goldGradient.createShader(b),
                        child: const Text('♡', style: TextStyle(fontSize: 28, color: Colors.white)),
                      ),
                    ]),
                    Expanded(child: _FamilyColumn(
                      side: 'Bride\'s Family',
                      parent1: WeddingConfig.brideFather,
                      parent2: WeddingConfig.brideMother,
                      grandParents: '${WeddingConfig.bridePatGrandFa}\n& ${WeddingConfig.bridePatGrandMo}',
                    )),
                  ],
                ),

                const SizedBox(height: 24),
                _GoldDivider(),
                const SizedBox(height: 20),

                Text('cordially invite you to the wedding of',
                    style: AppTextStyles.display(size: 14, style: FontStyle.italic, color: AppColors.textSecondary),
                    textAlign: TextAlign.center),
                const SizedBox(height: 16),

                ShaderMask(
                  shaderCallback: (b) => AppColors.goldGradient.createShader(b),
                  child: Text('${WeddingConfig.brideName}\n& ${WeddingConfig.groomName}',
                      style: AppTextStyles.script(size: isMobile ? 32 : 44, color: Colors.white),
                      textAlign: TextAlign.center),
                ),

                const SizedBox(height: 24),
                _GoldDivider(),
                const SizedBox(height: 20),

                _EventRow('Milni & Anand Karaj', 'ਆਨੰਦ ਕਾਰਜ',
                    '25th January 2027', '10:30 AM',
                    WeddingConfig.ceremonyVenue, WeddingConfig.ceremonyAddress),
                const SizedBox(height: 12),
                _EventRow('Grand Reception', 'ਰਿਸੈਪਸ਼ਨ',
                    '25th January 2027', '7:00 PM Onwards',
                    WeddingConfig.receptionVenue, WeddingConfig.receptionAddress),

                const SizedBox(height: 24),
                Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: AppColors.bgSecondary.withValues(alpha: 0.5),
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(color: AppColors.gold.withValues(alpha: 0.2)),
                  ),
                  child: Text(
                    '🍽️  Langar Prasad will be served at the Gurdwara following the ceremony.',
                    style: AppTextStyles.ui(size: 12, color: AppColors.textMuted),
                    textAlign: TextAlign.center,
                  ),
                ),

                const SizedBox(height: 20),
                Text(WeddingConfig.hashtag,
                    style: AppTextStyles.ui(size: 13, weight: FontWeight.w500, color: AppColors.textGold, letterSpacing: 1)),

                const SizedBox(height: 8),
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text('${WeddingConfig.contact1Name}: ', style: AppTextStyles.caption),
                    Text(WeddingConfig.contact1Phone, style: AppTextStyles.ui(size: 12, weight: FontWeight.w500, color: AppColors.textGold)),
                    Text('  ·  ', style: AppTextStyles.caption),
                    Text('${WeddingConfig.contact2Name}: ', style: AppTextStyles.caption),
                    Text(WeddingConfig.contact2Phone, style: AppTextStyles.ui(size: 12, weight: FontWeight.w500, color: AppColors.textGold)),
                  ],
                ),
              ],
            ),
          ),
          Container(
            height: 4,
            decoration: BoxDecoration(
              gradient: AppColors.goldGradient,
              borderRadius: const BorderRadius.vertical(bottom: Radius.circular(24)),
            ),
          ),
        ],
      ),
    );
  }
}

class _FamilyColumn extends StatelessWidget {
  const _FamilyColumn({required this.side, required this.parent1, required this.parent2, required this.grandParents});
  final String side, parent1, parent2, grandParents;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.center,
      children: [
        Text(side, style: AppTextStyles.label),
        const SizedBox(height: 8),
        Text(parent1, style: AppTextStyles.ui(size: 12, weight: FontWeight.w500, color: AppColors.textPrimary), textAlign: TextAlign.center),
        Text(parent2, style: AppTextStyles.ui(size: 12, color: AppColors.textSecondary), textAlign: TextAlign.center),
        const SizedBox(height: 6),
        Text(grandParents, style: AppTextStyles.ui(size: 10, color: AppColors.textMuted), textAlign: TextAlign.center),
      ],
    );
  }
}

class _EventRow extends StatelessWidget {
  const _EventRow(this.name, this.namePunjabi, this.date, this.time, this.venue, this.address);
  final String name, namePunjabi, date, time, venue, address;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        border: Border.all(color: AppColors.gold.withValues(alpha: 0.2)),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        children: [
          Container(
            width: 3,
            height: 50,
            decoration: BoxDecoration(
              gradient: AppColors.goldGradient,
              borderRadius: BorderRadius.circular(2),
            ),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Text(name, style: AppTextStyles.ui(size: 13, weight: FontWeight.w600, color: AppColors.textPrimary)),
                    const SizedBox(width: 8),
                    Text(namePunjabi, style: AppTextStyles.punjabi(size: 10, color: AppColors.gold.withValues(alpha: 0.6))),
                  ],
                ),
                const SizedBox(height: 2),
                Text('$date  ·  $time', style: AppTextStyles.ui(size: 11, color: AppColors.textGold)),
                Text('$venue, $address', style: AppTextStyles.ui(size: 11, color: AppColors.textMuted)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _GoldDivider extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Expanded(child: Container(height: 1, decoration: BoxDecoration(
            gradient: LinearGradient(colors: [Colors.transparent, AppColors.gold.withValues(alpha: 0.4)])))),
        const Padding(
          padding: EdgeInsets.symmetric(horizontal: 12),
          child: Text('✦', style: TextStyle(color: AppColors.gold, fontSize: 8)),
        ),
        Expanded(child: Container(height: 1, decoration: BoxDecoration(
            gradient: LinearGradient(colors: [AppColors.gold.withValues(alpha: 0.4), Colors.transparent])))),
      ],
    );
  }
}
