import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';
import '../../core/constants/wedding_data.dart';
import '../../shared/widgets/glass_card.dart';
import '../../shared/widgets/luxury_button.dart';
import '../../shared/widgets/section_header.dart';

class LocationSection extends StatelessWidget {
  const LocationSection({super.key});

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).size.width < 768;
    return Padding(
      padding: EdgeInsets.symmetric(vertical: 80, horizontal: isMobile ? 20 : 60),
      child: Column(
        children: [
          const SectionHeader(
            punjabi: 'ਥਾਂ',
            title: 'Venue & Location',
            subtitle: 'Find your way to the celebrations.',
          ),
          const SizedBox(height: 48),

          LayoutBuilder(builder: (_, c) {
            if (c.maxWidth > 700) {
              return Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(child: _VenueCard(
                    name: WeddingConfig.ceremonyVenue,
                    address: WeddingConfig.ceremonyAddress,
                    icon: '🙏',
                    type: 'Ceremony — Anand Karaj',
                    typePunjabi: 'ਆਨੰਦ ਕਾਰਜ',
                    mapsUrl: WeddingConfig.ceremonyMaps,
                    delay: 0,
                  )),
                  const SizedBox(width: 16),
                  Expanded(child: _VenueCard(
                    name: WeddingConfig.receptionVenue,
                    address: WeddingConfig.receptionAddress,
                    icon: '🥂',
                    type: 'Reception & Celebrations',
                    typePunjabi: 'ਰਿਸੈਪਸ਼ਨ',
                    mapsUrl: WeddingConfig.receptionMaps,
                    delay: 1,
                  )),
                ],
              );
            }
            return Column(
              children: [
                _VenueCard(
                  name: WeddingConfig.ceremonyVenue,
                  address: WeddingConfig.ceremonyAddress,
                  icon: '🙏',
                  type: 'Ceremony — Anand Karaj',
                  typePunjabi: 'ਆਨੰਦ ਕਾਰਜ',
                  mapsUrl: WeddingConfig.ceremonyMaps,
                  delay: 0,
                ),
                const SizedBox(height: 16),
                _VenueCard(
                  name: WeddingConfig.receptionVenue,
                  address: WeddingConfig.receptionAddress,
                  icon: '🥂',
                  type: 'Reception & Celebrations',
                  typePunjabi: 'ਰਿਸੈਪਸ਼ਨ',
                  mapsUrl: WeddingConfig.receptionMaps,
                  delay: 1,
                ),
              ],
            );
          }),

          const SizedBox(height: 32),

          ClipRRect(
            borderRadius: BorderRadius.circular(20),
            child: Container(
              height: isMobile ? 200 : 280,
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  colors: [AppColors.bgSecondary, AppColors.bgTertiary],
                ),
                border: Border.all(color: AppColors.gold.withValues(alpha: 0.2)),
              ),
              child: Center(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(Icons.map_outlined, size: 40, color: AppColors.gold.withValues(alpha: 0.4)),
                    const SizedBox(height: 12),
                    Text('Chandigarh, Punjab, India',
                        style: AppTextStyles.display(size: 16, color: AppColors.textMuted)),
                    const SizedBox(height: 8),
                    LuxuryButton(
                      label: 'Open in Google Maps',
                      icon: Icons.open_in_new,
                      variant: LuxuryButtonVariant.ghost,
                      small: true,
                      onTap: () => launchUrl(
                        Uri.parse('https://maps.google.com/?q=Chandigarh+Punjab+India'),
                        mode: LaunchMode.externalApplication,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ).animate().fadeIn(duration: 700.ms, delay: 300.ms),

          const SizedBox(height: 32),

          Wrap(
            spacing: 16,
            runSpacing: 16,
            alignment: WrapAlignment.center,
            children: [
              _InfoTile(
                icon: Icons.local_parking_outlined,
                title: 'Parking',
                body: WeddingConfig.parkingInfo,
              ),
              for (final (name, dist) in WeddingConfig.hotels)
                _InfoTile(
                  icon: Icons.hotel_outlined,
                  title: name,
                  body: 'Approx. $dist from ceremony venue',
                ),
            ],
          ),
        ],
      ),
    );
  }
}

class _VenueCard extends StatelessWidget {
  const _VenueCard({
    required this.name,
    required this.address,
    required this.icon,
    required this.type,
    required this.typePunjabi,
    required this.mapsUrl,
    required this.delay,
  });

  final String name, address, icon, type, typePunjabi, mapsUrl;
  final int delay;

  @override
  Widget build(BuildContext context) {
    return GlassCard(
      borderRadius: 20,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text(icon, style: const TextStyle(fontSize: 24)),
              const SizedBox(width: 12),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(type, style: AppTextStyles.label),
                  Text(typePunjabi, style: AppTextStyles.punjabi(size: 10, color: AppColors.gold.withValues(alpha: 0.5))),
                ],
              ),
            ],
          ),
          const SizedBox(height: 14),
          Text(name, style: AppTextStyles.cardTitle.copyWith(fontSize: 18)),
          const SizedBox(height: 4),
          Text(address, style: AppTextStyles.body),
          const SizedBox(height: 14),
          LuxuryButton(
            label: 'Get Directions',
            icon: Icons.directions_outlined,
            variant: LuxuryButtonVariant.ghost,
            small: true,
            fullWidth: true,
            onTap: () => launchUrl(Uri.parse(mapsUrl), mode: LaunchMode.externalApplication),
          ),
        ],
      ),
    ).animate().fadeIn(duration: 600.ms, delay: (delay * 150).ms);
  }
}

class _InfoTile extends StatelessWidget {
  const _InfoTile({required this.icon, required this.title, required this.body});
  final IconData icon;
  final String title, body;

  @override
  Widget build(BuildContext context) {
    return ConstrainedBox(
      constraints: const BoxConstraints(maxWidth: 300),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white.withValues(alpha: 0.6),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: AppColors.gold.withValues(alpha: 0.18)),
        ),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Icon(icon, size: 18, color: AppColors.gold),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: AppTextStyles.ui(size: 13, weight: FontWeight.w600, color: AppColors.textPrimary)),
                  const SizedBox(height: 4),
                  Text(body, style: AppTextStyles.body),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
